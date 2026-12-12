<?php
declare(strict_types=1);

require __DIR__ . '/config.php';

const DATA_FILE = __DIR__ . '/data.php';
const GUARD = "<?php exit; ?>\n";
const MAX_PLAYERS = 60;
const MAX_BODY = 8000;
const REACTIONS = ['👏', '🔥', '😂', '❤️', '🤯'];
const COMMANDS = ['next', 'prev', 'reveal', 'party', 'konf-kecil', 'konf-sedang', 'konf-besar', 'timer', 'timerreset', 'train', 'L', 'R', 'U', 'D', 'run', 'undo', 'level', 'lock', 'pulse'];
const MAX_EVENTS = 4000;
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
        'wc' => [], 'reactions' => [], 'commands' => [], 'seq' => 0,
        'timers' => [], 'mprog' => [], 'back' => [], 'fb' => [], 'cfg' => ['bg' => true, 'mute' => false],
        'label' => 'latihan', 'startedAt' => time(), 'events' => [], 'qmeta' => [], 'rxn' => 0,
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

function archivePath(): string
{
    return (defined('STORE_DIR') ? STORE_DIR : __DIR__) . '/db.json.php';
}

function ev(array &$db, string $type, array $data = []): void
{
    $db['events'][] = ['e' => $type, 't' => time()] + $data;
    if (count($db['events']) > MAX_EVENTS) {
        $db['events'] = array_slice($db['events'], -MAX_EVENTS);
    }
}

function normWord(string $t): string
{
    $t = mb_strtolower($t);
    $t = (string) preg_replace('/\s+/u', ' ', $t);
    $t = trim($t);
    return trim((string) preg_replace('/^[\p{P}\p{S}\s]+|[\p{P}\p{S}\s]+$/u', '', $t));
}

function timerView(array $db, string $tid): ?array
{
    $t = $db['timers'][$tid] ?? null;
    if ($t === null) {
        return null;
    }
    $el = $t['acc'] + ($t['run'] ? microtime(true) - $t['start'] : 0);
    $left = max(0, (int) round($t['dur'] - $el));
    return ['tid' => $tid, 'dur' => $t['dur'], 'left' => $left, 'run' => $t['run'] && $left > 0];
}

function gkey(array $db, string $pid): string
{
    $g = (int) ($db['players'][$pid]['group'] ?? 0);
    return $g > 0 ? 'g' . $g : $pid;
}

function missionView(array $db, array $slide, string $pid): ?array
{
    $mid = $slide['mid'] ?? '';
    if ($mid === '') {
        return null;
    }
    $all = $db['mprog'][$mid] ?? [];
    $stage = (int) ($slide['stage'] ?? 0);
    $n = 0;
    foreach ($all as $list) {
        if (in_array($stage, $list, true)) {
            $n++;
        }
    }
    $groups = [];
    foreach ($db['players'] as $p) {
        $groups[(int) ($p['group'] ?? 0) > 0 ? 'g' . $p['group'] : 'x' . $p['name']] = true;
    }
    return ['mid' => $mid, 'stage' => $stage, 'done' => $n, 'of' => max(1, count($groups)), 'mine' => $all[gkey($db, $pid)] ?? []];
}

function buildSummary(array $db): array
{
    $n = count($db['players']);
    $dur = [];
    $prev = null;
    foreach ($db['events'] as $e) {
        if ($e['e'] === 'slide') {
            if ($prev !== null) {
                $dur[$prev['sid']] = ($dur[$prev['sid']] ?? 0) + max(0, $e['t'] - $prev['t']);
            }
            $prev = $e;
        }
    }
    if ($prev !== null) {
        $dur[$prev['sid']] = ($dur[$prev['sid']] ?? 0) + max(0, time() - $prev['t']);
    }
    $q = [];
    foreach ($db['qmeta'] as $qid => $m) {
        $ans = $db['answers'][$qid] ?? [];
        $cnt = count($ans);
        $ok = 0;
        $sum = 0;
        $tally = array_fill(0, max(1, count($m['options'] ?? [])), 0);
        foreach ($ans as $a) {
            $sum += max(0, $a['t'] - $m['start']);
            $tally[$a['c']] = ($tally[$a['c']] ?? 0) + 1;
            if ($m['type'] === 'quiz' && $a['c'] === ($m['answer'] ?? -1)) {
                $ok++;
            }
        }
        $q[$qid] = [
            'type' => $m['type'], 'q' => $m['q'], 'answered' => $cnt, 'tally' => $tally,
            'participation' => $n > 0 ? round($cnt / $n, 2) : 0,
            'accuracy' => ($m['type'] === 'quiz' && $cnt > 0) ? round($ok / $cnt, 2) : null,
            'avgSeconds' => $cnt > 0 ? round($sum / $cnt, 1) : null,
            'revealed' => isset($db['revealed'][$qid]),
        ];
    }
    $words = [];
    foreach ($db['wc'] as $prompt => $list) {
        $arr = [];
        foreach ($list as $w) {
            if (empty($w['held'])) {
                $arr[] = ['text' => $w['text'], 'n' => count($w['by'])];
            }
        }
        usort($arr, fn($a, $b) => $b['n'] <=> $a['n']);
        $words[$prompt] = array_slice($arr, 0, 15);
    }
    $ratings = array_filter(array_column($db['fb'], 'rating'));
    $pulse = [0, 0, 0];
    foreach ($db['pulse'] as $c) {
        $pulse[$c]++;
    }
    return [
        'players' => $n, 'slideSeconds' => $dur, 'quizzes' => $q, 'words' => $words,
        'questions' => array_map(fn($x) => ['text' => $x['text'], 'ups' => count($x['ups']), 'status' => $x['status']], $db['questions']),
        'feedback' => [
            'count' => count($db['fb']),
            'avgRating' => $ratings ? round(array_sum($ratings) / count($ratings), 2) : null,
            'comments' => array_values(array_filter(array_column($db['fb'], 'text'))),
        ],
        'pulse' => $pulse, 'reactions' => $db['rxn'],
        'missionDone' => array_map(fn($m) => array_map('count', $m), $db['mprog']),
        'backFromBreak' => count($db['back']),
    ];
}

function sessionObj(array $db): array
{
    $players = [];
    foreach ($db['players'] as $id => $p) {
        $players[] = ['id' => $id, 'nick' => $p['name'], 'group' => $p['group'] ?? 0, 'joinedAt' => $p['joinedAt'] ?? 0, 'kind' => $p['kind'] ?? '', 'score' => $p['score']];
    }
    return [
        'id' => $db['game'], 'label' => $db['label'], 'startedAt' => $db['startedAt'], 'endedAt' => time(),
        'modeHP' => $db['mode'] === 'hp', 'players' => $players, 'events' => $db['events'], 'summary' => buildSummary($db),
    ];
}

function loadArchive(): array
{
    $raw = is_file(archivePath()) ? (string) file_get_contents(archivePath()) : '';
    $json = json_decode(substr($raw, strlen(GUARD)), true);
    return is_array($json) && isset($json['sessions']) ? $json : ['sessions' => []];
}

function archiveSession(array $db): void
{
    if (count($db['players']) === 0 && count($db['events']) < 3) {
        return;
    }
    $lock = fopen(archivePath() . '.lock', 'c');
    if ($lock === false) {
        return;
    }
    flock($lock, LOCK_EX);
    $arch = loadArchive();
    if (is_file(archivePath())) {
        @copy(archivePath(), dirname(archivePath()) . '/db.json.bak.php');
    }
    $arch['sessions'][] = sessionObj($db);
    $tmp = archivePath() . '.tmp';
    file_put_contents($tmp, GUARD . json_encode($arch, JSON_UNESCAPED_UNICODE));
    rename($tmp, archivePath());
    flock($lock, LOCK_UN);
    fclose($lock);
}

function csvOut(string $name, array $rows): never
{
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="' . $name . '"');
    $f = fopen('php://output', 'w');
    foreach ($rows as $r) {
        fputcsv($f, $r);
    }
    exit;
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

$hostActions = ['slide', 'reveal', 'sync', 'cmd', 'bonus', 'hide', 'reset', 'cur', 'mode', 'msg', 'pick', 'approve', 'label', 'cfg', 'manual', 'export', 'wipe'];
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
if ($cid !== '' && in_array($action, ['cmd', 'bonus', 'msg', 'pick', 'approve', 'mode', 'cfg', 'manual', 'label'], true)) {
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
            $kind = in_array($in['kind'] ?? '', ['mobile', 'desktop'], true) ? $in['kind'] : '';
            $db['players'][$pid] = ['name' => $name, 'score' => 0, 'group' => $group, 'dev' => $dev, 'kind' => $kind, 'joinedAt' => time()];
            ev($db, 'join', ['pid' => $pid, 'group' => $group, 'kind' => $kind]);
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
        $grank = 0;
        if ($player !== null && ($player['group'] ?? 0) > 0) {
            foreach (groupScores($db['players']) as $gi => $gs) {
                if ($gs['g'] === $player['group']) {
                    $gscore = $gs['score'];
                    $grank = $gi + 1;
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
            'gscore' => $gscore, 'grank' => $grank,
            'rank' => $rank, 'of' => $of,
            'mode' => $db['mode'], 'code' => $db['code'], 'count' => count($db['players']),
            'used' => array_values(array_unique($used)),
            'locked' => $db['locked'],
            'deadline' => $db['deadlines'][$qid] ?? 0, 'now' => time(),
            'msg' => $msg,
            'pulseOpen' => $db['pulseOpen'],
            'pulse' => $db['pulse'][$pid] ?? null,
            'questions' => array_slice($visible, -30),
            'cfg' => $db['cfg'],
            'tm' => isset($slide['tid']) ? timerView($db, $slide['tid']) : null,
            'mp' => missionView($db, $slide, $pid),
            'backed' => isset($db['back'][$pid]),
            'fb' => $db['fb'][$pid] ?? null,
        ];
        if (($slide['type'] ?? '') === 'word') {
            $prompt = $slide['prompt'] ?? '';
            $mine = [];
            $friends = [];
            foreach ($db['wc'][$prompt] ?? [] as $w) {
                if (!empty($w['held']) && !in_array($pid, $w['sent'], true)) {
                    continue;
                }
                if (in_array($pid, $w['sent'], true)) {
                    $mine[] = ['text' => $w['text'], 'n' => count($w['by']), 'held' => !empty($w['held'])];
                } else {
                    $friends[] = ['text' => $w['text'], 'key' => $w['key'], 'n' => count($w['by']), 'agreed' => in_array($pid, $w['by'], true)];
                }
            }
            usort($friends, fn($a, $b) => $b['n'] <=> $a['n']);
            $out['wmine'] = $mine;
            $out['wfriends'] = array_slice($friends, 0, 20);
        }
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
            ev($db, 'answer', ['pid' => $pid, 'qid' => $qid, 'c' => $choice, 'dt' => time() - ($slide['start'] ?? time())]);
        }
        break;

    case 'word':
        $text = clean($in['text'] ?? '', 24);
        $key = normWord($text);
        $prompt = $slide['prompt'] ?? '';
        if ($player === null || ($slide['type'] ?? '') !== 'word' || $key === '') {
            respond(['error' => 'Tulis kata dulu'], 400);
        }
        $list = $db['wc'][$prompt] ?? [];
        $sentBy = 0;
        foreach ($list as $w) {
            if (in_array($pid, $w['sent'], true)) {
                $sentBy++;
            }
        }
        if (isset($list[$key]) && in_array($pid, $list[$key]['sent'], true)) {
            respond(['error' => 'Kata itu sudah kamu kirim'], 409);
        }
        if ($sentBy >= 5) {
            respond(['error' => 'Maksimal 5 kata berbeda'], 429);
        }
        if (isset($list[$key])) {
            if (!in_array($pid, $list[$key]['by'], true)) {
                $list[$key]['by'][] = $pid;
            }
            $list[$key]['sent'][] = $pid;
        } else {
            $list[$key] = ['text' => $text, 'key' => $key, 'by' => [$pid], 'sent' => [$pid], 'held' => isBad($text)];
        }
        $db['wc'][$prompt] = $list;
        ev($db, 'word', ['pid' => $pid, 'prompt' => $prompt, 'key' => $key]);
        $out = ['ok' => true, 'held' => !empty($list[$key]['held'])];
        break;

    case 'agree':
        $prompt = $slide['prompt'] ?? '';
        $key = normWord(clean($in['key'] ?? '', 24));
        if ($player !== null && isset($db['wc'][$prompt][$key]) && empty($db['wc'][$prompt][$key]['held']) && !in_array($pid, $db['wc'][$prompt][$key]['by'], true)) {
            $db['wc'][$prompt][$key]['by'][] = $pid;
            ev($db, 'agree', ['pid' => $pid, 'prompt' => $prompt, 'key' => $key]);
        }
        break;

    case 'mprog':
        $mid = $slide['mid'] ?? '';
        $stage = (int) ($in['stage'] ?? 0);
        if ($player !== null && $mid !== '' && $stage >= 0 && $stage < 10) {
            $gk = gkey($db, $pid);
            $cur = $db['mprog'][$mid][$gk] ?? [];
            if (($in['undo'] ?? false) === true) {
                $cur = array_values(array_diff($cur, [$stage]));
            } elseif (!in_array($stage, $cur, true)) {
                $cur[] = $stage;
                ev($db, 'mission', ['pid' => $pid, 'mid' => $mid, 'stage' => $stage]);
            }
            $db['mprog'][$mid][$gk] = $cur;
        }
        break;

    case 'back':
        if ($player !== null && !isset($db['back'][$pid])) {
            $db['back'][$pid] = time();
            $tv = isset($slide['tid']) ? timerView($db, $slide['tid']) : null;
            if ($tv !== null && $tv['run'] && $tv['left'] > 0) {
                $db['players'][$pid]['score'] += 10;
            }
            ev($db, 'back', ['pid' => $pid]);
        }
        break;

    case 'fb':
        if ($player !== null) {
            $rating = max(0, min(5, (int) ($in['rating'] ?? 0)));
            $db['fb'][$pid] = ['rating' => $rating, 'text' => clean($in['text'] ?? '', 140), 't' => time()];
            ev($db, 'feedback', ['pid' => $pid, 'rating' => $rating]);
        }
        break;

    case 'react':
        if ($player !== null && in_array($in['emoji'] ?? '', REACTIONS, true)) {
            $db['reactions'][] = ['id' => ++$db['seq'], 'e' => $in['emoji']];
            $db['reactions'] = array_slice($db['reactions'], -40);
            $db['rxn']++;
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
        ev($db, 'ask', ['pid' => $pid]);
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
            ev($db, 'pulse', ['pid' => $pid, 'c' => $choice]);
        }
        break;

    case 'slide':
        $type = $in['type'] ?? '';
        $db['locked'] = false;
        $sid = clean($in['sid'] ?? '', 24);
        if ($type === 'quiz' || $type === 'poll') {
            $options = array_map(fn($o) => clean($o, 100), array_slice((array) ($in['options'] ?? []), 0, 3));
            $s = [
                'type' => $type,
                'qid' => clean($in['qid'] ?? '', 12),
                'q' => clean($in['q'] ?? '', 200),
                'options' => $options,
                'start' => time(),
                'seconds' => max(0, min(60, (int) ($in['seconds'] ?? 0))),
                'sid' => $sid,
            ];
            if ($type === 'quiz') {
                $s['answer'] = max(0, min(count($options) - 1, (int) ($in['answer'] ?? 0)));
            }
            $db['slide'] = $s;
            if (!isset($db['qmeta'][$s['qid']])) {
                $db['qmeta'][$s['qid']] = ['type' => $type, 'q' => $s['q'], 'options' => $options, 'answer' => $s['answer'] ?? null, 'start' => $s['start']];
            }
        } elseif ($type === 'word') {
            $db['slide'] = ['type' => 'word', 'prompt' => clean($in['prompt'] ?? '', 120), 'sid' => $sid];
        } elseif (in_array($type, ['ask', 'pulse', 'feedback', 'winner'], true)) {
            $db['slide'] = ['type' => $type, 'sid' => $sid];
        } elseif ($type === 'mission' || $type === 'break') {
            $tid = clean($in['tid'] ?? '', 16);
            $db['slide'] = ['type' => $type, 'sid' => $sid, 'tid' => $tid, 'dur' => max(0, min(7200, (int) ($in['dur'] ?? 0))),
                'mid' => clean($in['mid'] ?? '', 12), 'stage' => max(0, min(9, (int) ($in['stage'] ?? 0)))];
        } else {
            $db['slide'] = ['type' => 'wait', 'sid' => $sid];
        }
        // bagian (bab) sekarang: nomor 0 berarti Pembuka
        $bg = (array) ($in['bagian'] ?? []);
        $db['slide']['bagian'] = ['n' => max(0, min(20, (int) ($bg['n'] ?? 0))), 'nama' => clean($bg['nama'] ?? '', 40), 'total' => max(0, min(20, (int) ($bg['total'] ?? 0)))];
        $lastSlide = null;
        foreach (array_reverse($db['events']) as $e) {
            if ($e['e'] === 'slide') {
                $lastSlide = $e;
                break;
            }
        }
        if ($lastSlide === null || $lastSlide['sid'] !== $sid) {
            ev($db, 'slide', ['sid' => $sid, 'type' => $type]);
        }
        break;

    case 'reveal':
        if (($slide['type'] ?? '') === 'quiz' && $qid !== '' && ($in['qid'] ?? '') === $qid && !isset($db['revealed'][$qid])) {
            $db['revealed'][$qid] = true;
            ev($db, 'reveal', ['qid' => $qid]);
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
        $prompt = (string) ($in['prompt'] ?? ($slide['prompt'] ?? ''));
        $withNames = ($in['names'] ?? false) === true;
        $words = [];
        $held = [];
        foreach ($db['wc'][$prompt] ?? [] as $w) {
            if (!empty($w['held'])) {
                $held[] = $w['text'];
                continue;
            }
            $row = ['text' => $w['text'], 'key' => $w['key'], 'n' => count($w['by'])];
            if ($withNames) {
                $row['by'] = array_map(fn($id) => $db['players'][$id]['name'] ?? '?', $w['by']);
            }
            $words[] = $row;
        }
        usort($words, fn($a, $b) => $b['n'] <=> $a['n']);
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
            'words' => $words,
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
            'cfg' => $db['cfg'], 'label' => $db['label'],
            'tm' => isset($slide['tid']) ? timerView($db, $slide['tid']) : null,
            'mp' => missionView($db, $slide, ''),
            'mgroups' => $db['mprog'][$slide['mid'] ?? ''] ?? new stdClass(),
            'back' => count($db['back']),
            'fbCount' => count($db['fb']),
            'slideType' => $slide['type'] ?? '',
            'answered' => count($db['answers'][$qid] ?? []),
        ];
        break;

    case 'cmd':
        $cmd = $in['cmd'] ?? '';
        if (in_array($cmd, COMMANDS, true) || preg_match('/^goto:\d{1,3}$/', $cmd)) {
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
            } elseif (($cmd === 'timer' || $cmd === 'timerreset') && !empty($slide['tid'])) {
                $tid = $slide['tid'];
                $tv = timerView($db, $tid);
                $now = microtime(true);
                if ($cmd === 'timerreset' || $tv === null || $tv['left'] <= 0) {
                    unset($db['timers'][$tid]);
                    if ($cmd === 'timer') {
                        $db['timers'][$tid] = ['dur' => $slide['dur'], 'start' => $now, 'acc' => 0, 'run' => true];
                    }
                } elseif ($db['timers'][$tid]['run']) {
                    $db['timers'][$tid]['acc'] += $now - $db['timers'][$tid]['start'];
                    $db['timers'][$tid]['run'] = false;
                } else {
                    $db['timers'][$tid]['start'] = $now;
                    $db['timers'][$tid]['run'] = true;
                }
                ev($db, 'timer', ['tid' => $tid, 'op' => $cmd]);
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
            'bagian' => ['n' => max(0, min(20, (int) (((array) ($in['bagian'] ?? []))['n'] ?? 0))), 'nama' => clean(((array) ($in['bagian'] ?? []))['nama'] ?? '', 40), 'total' => max(0, min(20, (int) (((array) ($in['bagian'] ?? []))['total'] ?? 0)))],
            'bagianList' => array_map(fn($b) => ['i' => max(0, (int) ($b['i'] ?? 0)), 'n' => max(0, min(20, (int) ($b['n'] ?? 0))), 'nama' => clean($b['nama'] ?? '', 40)], array_slice(array_values((array) ($in['bagianList'] ?? [])), 0, 12)),
        ];
        break;

    case 'mode':
        $db['mode'] = ($in['mode'] ?? '') === 'laptop' ? 'laptop' : 'hp';
        ev($db, 'mode', ['mode' => $db['mode']]);
        $out = ['ok' => true, 'mode' => $db['mode']];
        break;

    case 'msg':
        $text = clean($in['text'] ?? '', 80);
        $db['msg'] = $text === '' ? null : ['id' => ++$db['seq'], 'text' => $text, 't' => time()];
        ev($db, 'msg', ['len' => mb_strlen($text)]);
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
        $hk = normWord((string) $text);
        foreach (array_keys($db['wc']) as $pr) {
            if (isset($db['wc'][$pr][$hk])) {
                $db['wc'][$pr][$hk]['held'] = false;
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
        $hk = normWord((string) $text);
        foreach (array_keys($db['wc']) as $pr) {
            unset($db['wc'][$pr][$hk]);
        }
        break;

    case 'reset':
        archiveSession($db);
        $seq = $db['seq'];
        $mode = $db['mode'];
        $cfg = $db['cfg'];
        $label = in_array($in['label'] ?? '', ['latihan', 'acara'], true) ? $in['label'] : $db['label'];
        $db = fresh();
        $db['seq'] = $seq;
        $db['mode'] = $mode;
        $db['cfg'] = $cfg;
        $db['label'] = $label;
        $out = ['ok' => true, 'archived' => true];
        break;

    case 'label':
        $db['label'] = ($in['label'] ?? '') === 'acara' ? 'acara' : 'latihan';
        break;

    case 'cfg':
        if (isset($in['bg'])) {
            $db['cfg']['bg'] = (bool) $in['bg'];
        }
        if (isset($in['mute'])) {
            $db['cfg']['mute'] = (bool) $in['mute'];
        }
        break;

    case 'manual':
        $g = (int) ($in['group'] ?? 0);
        $choice = $in['choice'] ?? null;
        if (in_array($slide['type'] ?? '', ['quiz', 'poll'], true) && is_int($choice) && $choice >= 0 && $choice < count($slide['options'] ?? [])
            && !isset($db['revealed'][$qid]) && $g >= 1 && $g <= 8) {
            foreach ($db['players'] as $id => $p) {
                if ((int) ($p['group'] ?? 0) === $g) {
                    $db['answers'][$qid][$id] = ['c' => $choice, 't' => $slide['start'] + 30];
                }
            }
            ev($db, 'manual', ['group' => $g, 'qid' => $qid, 'c' => $choice]);
        }
        break;

    case 'export':
        $arch = loadArchive();
        $live = sessionObj($db);
        $live['live'] = true;
        $arch['sessions'][] = $live;
        $fmt = (string) ($in['fmt'] ?? 'json');
        if ($fmt === 'json') {
            header('Content-Disposition: attachment; filename="db.json"');
            echo json_encode($arch, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
            exit;
        }
        $rows = [];
        if ($fmt === 'jawaban') {
            $rows[] = ['sesi', 'label', 'soal', 'tipe', 'dijawab', 'peserta', 'akurasi', 'rata_detik'];
            foreach ($arch['sessions'] as $se) {
                foreach ($se['summary']['quizzes'] ?? [] as $qid => $q) {
                    $rows[] = [$se['id'], $se['label'], $q['q'], $q['type'], $q['answered'], $se['summary']['players'], $q['accuracy'], $q['avgSeconds']];
                }
            }
            csvOut('jawaban.csv', $rows);
        }
        if ($fmt === 'umpan-balik') {
            $rows[] = ['sesi', 'label', 'rata_bintang', 'komentar'];
            foreach ($arch['sessions'] as $se) {
                foreach ($se['summary']['feedback']['comments'] ?? [] as $c) {
                    $rows[] = [$se['id'], $se['label'], $se['summary']['feedback']['avgRating'], $c];
                }
            }
            csvOut('umpan-balik.csv', $rows);
        }
        $rows[] = ['sesi', 'label', 'slide', 'kata', 'jumlah'];
        foreach ($arch['sessions'] as $se) {
            foreach ($se['summary']['words'] ?? [] as $pr => $list) {
                foreach ($list as $w) {
                    $rows[] = [$se['id'], $se['label'], $pr, $w['text'], $w['n']];
                }
            }
        }
        csvOut('kata.csv', $rows);

    case 'wipe':
        if (($in['confirm'] ?? '') === 'HAPUS') {
            if (is_file(archivePath())) {
                @copy(archivePath(), dirname(archivePath()) . '/db.json.bak.php');
                @unlink(archivePath());
            }
        } else {
            respond(['error' => 'konfirmasi'], 400);
        }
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
