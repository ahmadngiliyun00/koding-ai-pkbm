<?php
declare(strict_types=1);

require __DIR__ . '/config.php';

const DATA_FILE = __DIR__ . '/data.php';
const GUARD = "<?php exit; ?>\n";
const MAX_PLAYERS = 60;
const MAX_BODY = 8000;
const REACTIONS = ['👏', '🔥', '😂', '❤️', '🤯'];
const COMMANDS = ['next', 'prev', 'reveal', 'party', 'timer', 'train', 'L', 'R', 'U', 'D', 'run', 'undo', 'level', 'lock', 'pulse'];
const BAD_WORDS = [
    'anjing', 'anjir', 'babi', 'bangsat', 'bajingan', 'brengsek', 'kampret', 'kontol', 'memek', 'ngentot',
    'jancok', 'jancuk', 'asu', 'tolol', 'goblok', 'bodoh', 'setan', 'sialan', 'tai', 'tahi', 'monyet', 'kimak', 'bego', 'idiot',
];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

function respond(array $data, int $code = 200): never
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function newCode(): string
{
    $chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    $code = '';
    for ($i = 0; $i < 4; $i++) {
        $code .= $chars[random_int(0, strlen($chars) - 1)];
    }
    return $code;
}

function fresh(): array
{
    return [
        'game' => bin2hex(random_bytes(4)), 'code' => newCode(), 'mode' => 'hp',
        'players' => [], 'slide' => ['type' => 'wait'], 'answers' => [], 'revealed' => [],
        'words' => [], 'reactions' => [], 'commands' => [], 'seq' => 0,
        'cur' => null, 'msg' => null, 'questions' => [], 'qseq' => 0, 'shownQ' => 0,
        'pulse' => [], 'pulseOpen' => false, 'locked' => false, 'deadlines' => [], 'cids' => [],
    ];
}

function clean(mixed $text, int $max): string
{
    if (!is_string($text)) {
        return '';
    }
    $text = trim((string) preg_replace('/[\p{C}<>]+/u', '', $text));
    return mb_substr($text, 0, $max);
}

function isBad(string $text): bool
{
    $t = mb_strtolower($text);
    $t = strtr($t, ['0' => 'o', '1' => 'i', '3' => 'e', '4' => 'a', '5' => 's', '@' => 'a', '$' => 's']);
    foreach (preg_split('/[^\p{L}]+/u', $t, -1, PREG_SPLIT_NO_EMPTY) ?: [] as $token) {
        foreach (BAD_WORDS as $bad) {
            if ($token === $bad || (strlen($bad) >= 5 && str_contains($token, $bad))) {
                return true;
            }
        }
    }
    return false;
}

function rankOf(array $players, string $pid): array
{
    $mine = $players[$pid]['score'] ?? 0;
    $rank = 1;
    foreach ($players as $p) {
        if ($p['score'] > $mine) {
            $rank++;
        }
    }
    return [$rank, count($players)];
}

function groupScores(array $players): array
{
    $groups = [];
    for ($g = 1; $g <= 8; $g++) {
        $groups[$g] = ['g' => $g, 'score' => 0, 'n' => 0];
    }
    foreach ($players as $p) {
        $g = (int) ($p['group'] ?? 0);
        if ($g >= 1 && $g <= 8) {
            $groups[$g]['score'] += $p['score'];
            $groups[$g]['n']++;
        }
    }
    $list = array_values(array_filter($groups, fn($x) => $x['n'] > 0));
    usort($list, fn($a, $b) => $b['score'] <=> $a['score']);
    return $list;
}

function questionView(array $q, string $pid, bool $forHost): array
{
    $v = ['id' => $q['id'], 'text' => $q['text'], 'ups' => count($q['ups']), 'status' => $q['status']];
    if ($forHost) {
        $v['by'] = $q['by'];
    } else {
        $v['mine'] = $q['pid'] === $pid;
        $v['voted'] = in_array($pid, $q['ups'], true);
    }
    return $v;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['error' => 'method'], 405);
}
$raw = (string) file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if (strlen($raw) > MAX_BODY) {
    respond(['error' => 'terlalu besar'], 413);
}
$in = json_decode($raw, true);
if (!is_array($in)) {
    respond(['error' => 'json'], 400);
}
$action = is_string($in['action'] ?? null) ? $in['action'] : '';

$hostActions = ['slide', 'reveal', 'sync', 'cmd', 'bonus', 'hide', 'reset', 'cur', 'mode', 'msg', 'pick', 'approve'];
if (in_array($action, $hostActions, true)) {
    $key = is_string($in['key'] ?? null) ? $in['key'] : '';
    if (strlen(HOST_KEY) < 6 || !hash_equals(HOST_KEY, $key)) {
        usleep(500000);
        respond(['error' => 'key'], 403);
    }
}

$fp = fopen(DATA_FILE, 'c+');
if ($fp === false) {
    respond(['error' => 'Folder tidak bisa ditulis'], 500);
}
$readOnly = in_array($action, ['state', 'sync'], true);
flock($fp, $readOnly ? LOCK_SH : LOCK_EX);
$body = (string) stream_get_contents($fp);
$db = json_decode(substr($body, strlen(GUARD)), true);
if (!is_array($db)) {
    if ($readOnly) {
        flock($fp, LOCK_EX);
        $body = (string) stream_get_contents($fp, -1, 0);
        $db = json_decode(substr($body, strlen(GUARD)), true);
        $readOnly = false;
    }
    if (!is_array($db)) {
        $db = fresh();
    }
}
foreach (fresh() as $k => $v) {
    if (!array_key_exists($k, $db)) {
        $db[$k] = $v;
    }
}

$pid = is_string($in['pid'] ?? null) ? $in['pid'] : '';
$player = $db['players'][$pid] ?? null;
$slide = $db['slide'];
$qid = $slide['qid'] ?? '';
$out = ['ok' => true];

// Perintah dengan id unik tidak dijalankan dua kali
$cid = is_string($in['cid'] ?? null) ? substr($in['cid'], 0, 24) : '';
if ($cid !== '' && in_array($action, ['cmd', 'bonus', 'msg', 'pick', 'approve', 'mode'], true)) {
    if (in_array($cid, $db['cids'], true)) {
        $action = 'noop';
    } else {
        $db['cids'][] = $cid;
        $db['cids'] = array_slice($db['cids'], -80);
    }
}

switch ($action) {
    case 'noop':
        $out = ['ok' => true, 'dup' => true];
        break;

    case 'join':
        $group = (int) ($in['group'] ?? 0);
        if ($group < 1 || $group > 8) {
            $group = 0;
        }
        $dev = clean($in['dev'] ?? '', 24);
        if ($db['mode'] === 'laptop') {
            if ($group === 0) {
                respond(['error' => 'Pilih kelompok dulu'], 400);
            }
            $name = 'Kelompok ' . $group;
        } else {
            $name = clean($in['name'] ?? '', 20);
            if ($name === '') {
                respond(['error' => 'Isi nama dulu'], 400);
            }
            if ($group === 0 && preg_match('/^Kelompok ([1-8])$/u', $name, $m)) {
                $group = (int) $m[1];
            }
        }
        $pid = '';
        foreach ($db['players'] as $id => $p) {
            if (mb_strtolower($p['name']) === mb_strtolower($name)) {
                $pid = (string) $id;
            }
        }
        if ($pid === '') {
            if (count($db['players']) >= MAX_PLAYERS) {
                respond(['error' => 'Ruangan penuh'], 429);
            }
            $pid = 'p' . bin2hex(random_bytes(8));
            $db['players'][$pid] = ['name' => $name, 'score' => 0, 'group' => $group, 'dev' => $dev];
        } else {
            $old = $db['players'][$pid];
            if (($old['dev'] ?? '') !== '' && $dev !== '' && $old['dev'] !== $dev) {
                respond(['error' => $db['mode'] === 'laptop' ? 'Kelompok ini sudah dipakai, pilih yang lain' : 'Nama ini sudah dipakai, tambahkan huruf lain'], 409);
            }
            if (($old['dev'] ?? '') === '') {
                $db['players'][$pid]['dev'] = $dev;
            }
            if ($group > 0) {
                $db['players'][$pid]['group'] = $group;
            }
        }
        $out = ['pid' => $pid, 'name' => $db['players'][$pid]['name'], 'group' => $db['players'][$pid]['group'] ?? 0];
        break;

    case 'state':
        $revealed = isset($db['revealed'][$qid]);
        $view = $slide;
        if (!$revealed || ($slide['type'] ?? '') !== 'quiz') {
            unset($view['answer']);
        }
        $msg = null;
        if (is_array($db['msg']) && time() - $db['msg']['t'] <= 10) {
            $msg = ['id' => $db['msg']['id'], 'text' => $db['msg']['text'], 'left' => 10 - (time() - $db['msg']['t'])];
        }
        $visible = [];
        foreach ($db['questions'] as $q) {
            if ($q['status'] !== 'new' || $q['pid'] === $pid) {
                $visible[] = questionView($q, $pid, false);
            }
        }
        $used = [];
        foreach ($db['players'] as $p) {
            if (($p['group'] ?? 0) > 0) {
                $used[] = $p['group'];
            }
        }
        [$rank, $of] = $player !== null ? rankOf($db['players'], $pid) : [0, count($db['players'])];
        $gscore = 0;
        if ($player !== null && ($player['group'] ?? 0) > 0) {
            foreach (groupScores($db['players']) as $gs) {
                if ($gs['g'] === $player['group']) {
                    $gscore = $gs['score'];
                }
            }
        }
        $out = [
            'joined' => $player !== null,
            'slide' => $view,
            'revealed' => $revealed,
            'choice' => $db['answers'][$qid][$pid]['c'] ?? null,
            'score' => $player['score'] ?? 0,
            'name' => $player['name'] ?? '',
            'group' => $player['group'] ?? 0,
            'gscore' => $gscore,
            'rank' => $rank, 'of' => $of,
            'mode' => $db['mode'], 'code' => $db['code'], 'count' => count($db['players']),
            'used' => array_values(array_unique($used)),
            'locked' => $db['locked'],
            'deadline' => $db['deadlines'][$qid] ?? 0, 'now' => time(),
            'msg' => $msg,
            'pulseOpen' => $db['pulseOpen'],
            'pulse' => $db['pulse'][$pid] ?? null,
            'questions' => array_slice($visible, -30),
        ];
        break;

    case 'answer':
        $choice = $in['choice'] ?? null;
        $kind = $slide['type'] ?? '';
        $deadline = $db['deadlines'][$qid] ?? 0;
        $valid = $player !== null && $qid !== '' && ($in['qid'] ?? '') === $qid
            && ($kind === 'quiz' || $kind === 'poll')
            && is_int($choice) && $choice >= 0 && $choice < count($slide['options'] ?? [])
            && !isset($db['revealed'][$qid]) && !isset($db['answers'][$qid][$pid])
            && !$db['locked'] && !($deadline > 0 && time() > $deadline);
        if ($valid) {
            $db['answers'][$qid][$pid] = ['c' => $choice, 't' => time()];
        }
        break;

    case 'word':
        $word = clean($in['text'] ?? '', 24);
        $mine = array_filter($db['words'], fn($w) => $w['pid'] === $pid && $w['prompt'] === ($slide['prompt'] ?? ''));
        if ($player !== null && ($slide['type'] ?? '') === 'word' && $word !== '' && count($mine) < 3) {
            $db['words'][] = ['pid' => $pid, 'text' => $word, 'prompt' => $slide['prompt'], 'held' => isBad($word)];
            $out = ['ok' => true, 'held' => isBad($word)];
        }
        break;

    case 'react':
        if ($player !== null && in_array($in['emoji'] ?? '', REACTIONS, true)) {
            $db['reactions'][] = ['id' => ++$db['seq'], 'e' => $in['emoji']];
            $db['reactions'] = array_slice($db['reactions'], -40);
        }
        break;

    case 'ask':
        if ($player === null) {
            respond(['error' => 'pid'], 403);
        }
        $text = clean($in['text'] ?? '', 140);
        $count = count(array_filter($db['questions'], fn($q) => $q['pid'] === $pid));
        if ($text === '') {
            respond(['error' => 'Tulis pertanyaannya dulu'], 400);
        }
        if ($count >= 3) {
            respond(['error' => 'Maksimal 3 pertanyaan'], 429);
        }
        $db['questions'][] = [
            'id' => ++$db['qseq'], 'pid' => $pid, 'by' => $player['name'], 'text' => $text,
            'status' => 'new', 'ups' => [], 't' => time(),
        ];
        break;

    case 'upvote':
        if ($player === null) {
            respond(['error' => 'pid'], 403);
        }
        foreach ($db['questions'] as $i => $q) {
            if ($q['id'] === (int) ($in['id'] ?? 0) && $q['status'] !== 'new' && !in_array($pid, $q['ups'], true)) {
                $db['questions'][$i]['ups'][] = $pid;
            }
        }
        break;

    case 'pulse':
        if ($player === null) {
            respond(['error' => 'pid'], 403);
        }
        $choice = $in['choice'] ?? null;
        if (is_int($choice) && $choice >= 0 && $choice <= 2 && ($db['pulseOpen'] || ($slide['type'] ?? '') === 'pulse')) {
            $db['pulse'][$pid] = $choice;
        }
        break;

    case 'slide':
        $type = $in['type'] ?? '';
        $db['locked'] = false;
        if ($type === 'quiz' || $type === 'poll') {
            $options = array_map(fn($o) => clean($o, 100), array_slice((array) ($in['options'] ?? []), 0, 3));
            $s = [
                'type' => $type,
                'qid' => clean($in['qid'] ?? '', 12),
                'q' => clean($in['q'] ?? '', 200),
                'options' => $options,
                'start' => time(),
                'seconds' => max(0, min(60, (int) ($in['seconds'] ?? 0))),
            ];
            if ($type === 'quiz') {
                $s['answer'] = max(0, min(count($options) - 1, (int) ($in['answer'] ?? 0)));
            }
            $db['slide'] = $s;
        } elseif ($type === 'word') {
            $db['slide'] = ['type' => 'word', 'prompt' => clean($in['prompt'] ?? '', 120)];
        } elseif ($type === 'ask' || $type === 'pulse') {
            $db['slide'] = ['type' => $type];
        } else {
            $db['slide'] = ['type' => 'wait'];
        }
        break;

    case 'reveal':
        if (($slide['type'] ?? '') === 'quiz' && $qid !== '' && ($in['qid'] ?? '') === $qid && !isset($db['revealed'][$qid])) {
            $db['revealed'][$qid] = true;
            foreach ($db['answers'][$qid] ?? [] as $id => $a) {
                if ($a['c'] === $slide['answer'] && isset($db['players'][$id])) {
                    $db['players'][$id]['score'] += 100 + max(0, 30 - ($a['t'] - $slide['start']));
                }
            }
        }
        break;

    case 'sync':
        $tally = [0, 0, 0];
        foreach ($db['answers'][$qid] ?? [] as $a) {
            $tally[$a['c']]++;
        }
        $players = [];
        foreach ($db['players'] as $id => $p) {
            $players[] = ['id' => $id, 'name' => $p['name'], 'score' => $p['score'], 'group' => $p['group'] ?? 0];
        }
        usort($players, fn($a, $b) => $b['score'] <=> $a['score']);
        $prompt = $in['prompt'] ?? '';
        $words = array_values(array_filter($db['words'], fn($w) => $w['prompt'] === $prompt && empty($w['held'])));
        $held = array_values(array_unique(array_column(array_filter($db['words'], fn($w) => !empty($w['held'])), 'text')));
        $pulseTally = [0, 0, 0];
        foreach ($db['pulse'] as $c) {
            $pulseTally[$c]++;
        }
        $shown = null;
        $all = [];
        foreach ($db['questions'] as $q) {
            $all[] = questionView($q, '', true);
            if ($q['id'] === $db['shownQ']) {
                $shown = questionView($q, '', true);
            }
        }
        $out = [
            'game' => $db['game'], 'code' => $db['code'], 'mode' => $db['mode'],
            'players' => $players,
            'groups' => groupScores($db['players']),
            'qid' => $qid,
            'tally' => $tally,
            'revealed' => array_keys($db['revealed']),
            'words' => array_column($words, 'text'),
            'held' => $held,
            'reactions' => $db['reactions'],
            'commands' => $db['commands'],
            'seq' => $db['seq'],
            'cur' => $db['cur'],
            'questions' => $all,
            'shownQ' => $shown,
            'pulseOpen' => $db['pulseOpen'],
            'pulseTally' => $pulseTally,
            'locked' => $db['locked'],
            'deadline' => $db['deadlines'][$qid] ?? 0, 'now' => time(),
        ];
        break;

    case 'cmd':
        $cmd = $in['cmd'] ?? '';
        if (in_array($cmd, COMMANDS, true)) {
            if ($cmd === 'lock') {
                $db['locked'] = !$db['locked'];
            } elseif ($cmd === 'pulse') {
                $db['pulseOpen'] = !$db['pulseOpen'];
                if ($db['pulseOpen']) {
                    $db['pulse'] = [];
                }
            } elseif ($cmd === 'timer' && ($slide['type'] ?? '') === 'quiz' && ($slide['seconds'] ?? 0) > 0 && !isset($db['revealed'][$qid])) {
                $d = $db['deadlines'][$qid] ?? 0;
                $db['deadlines'][$qid] = $d > time() ? time() : time() + $slide['seconds'];
            }
            $db['commands'][] = ['id' => ++$db['seq'], 'c' => $cmd];
            $db['commands'] = array_slice($db['commands'], -20);
        }
        break;

    case 'cur':
        $db['cur'] = [
            'i' => max(0, (int) ($in['i'] ?? 0)), 'n' => max(0, (int) ($in['n'] ?? 0)),
            'title' => clean($in['title'] ?? '', 80), 'type' => clean($in['type'] ?? '', 12),
            'notes' => clean($in['notes'] ?? '', 900), 't' => time(),
        ];
        break;

    case 'mode':
        $db['mode'] = ($in['mode'] ?? '') === 'laptop' ? 'laptop' : 'hp';
        $out = ['ok' => true, 'mode' => $db['mode']];
        break;

    case 'msg':
        $text = clean($in['text'] ?? '', 80);
        $db['msg'] = $text === '' ? null : ['id' => ++$db['seq'], 'text' => $text, 't' => time()];
        break;

    case 'pick':
        $status = $in['status'] ?? '';
        if (in_array($status, ['shown', 'done', 'approved', 'new'], true)) {
            foreach ($db['questions'] as $i => $q) {
                if ($q['id'] === (int) ($in['id'] ?? 0)) {
                    if ($status === 'shown') {
                        foreach ($db['questions'] as $j => $other) {
                            if ($other['status'] === 'shown') {
                                $db['questions'][$j]['status'] = 'approved';
                            }
                        }
                        $db['shownQ'] = $q['id'];
                    } elseif ($db['shownQ'] === $q['id']) {
                        $db['shownQ'] = 0;
                    }
                    $db['questions'][$i]['status'] = $status;
                }
            }
        }
        break;

    case 'approve':
        $text = $in['text'] ?? '';
        foreach ($db['words'] as $i => $w) {
            if ($w['text'] === $text) {
                $db['words'][$i]['held'] = false;
            }
        }
        foreach ($db['questions'] as $i => $q) {
            if ($q['id'] === (int) ($in['id'] ?? 0) && $q['status'] === 'new') {
                $db['questions'][$i]['status'] = 'approved';
            }
        }
        break;

    case 'bonus':
        if ($player !== null) {
            $db['players'][$pid]['score'] += 10;
        }
        break;

    case 'hide':
        $text = $in['text'] ?? '';
        $db['words'] = array_values(array_filter($db['words'], fn($w) => $w['text'] !== $text));
        break;

    case 'reset':
        $seq = $db['seq'];
        $mode = $db['mode'];
        $db = fresh();
        $db['seq'] = $seq;
        $db['mode'] = $mode;
        break;

    default:
        respond(['error' => 'action'], 400);
}

if (!$readOnly) {
    rewind($fp);
    ftruncate($fp, 0);
    fwrite($fp, GUARD . json_encode($db, JSON_UNESCAPED_UNICODE));
    fflush($fp);
}
flock($fp, LOCK_UN);
fclose($fp);
respond($out);
