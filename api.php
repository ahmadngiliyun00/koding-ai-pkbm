<?php
declare(strict_types=1);

require __DIR__ . '/config.php';

const DATA_FILE = __DIR__ . '/data.php';
const GUARD = "<?php exit; ?>\n";
const MAX_PLAYERS = 60;
const REACTIONS = ['👏', '🔥', '😂', '❤️', '🤯'];
const COMMANDS = ['next', 'prev', 'reveal', 'party', 'timer', 'train', 'L', 'R', 'U', 'D', 'run', 'undo', 'level'];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(array $data, int $code = 200): never
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function fresh(): array
{
    return [
        'game' => bin2hex(random_bytes(4)),
        'players' => [], 'slide' => ['type' => 'wait'], 'answers' => [], 'revealed' => [],
        'words' => [], 'reactions' => [], 'commands' => [], 'seq' => 0,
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

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond(['error' => 'method'], 405);
}
$raw = (string) file_get_contents('php://input', false, null, 0, 4000);
$in = json_decode($raw, true);
if (!is_array($in)) {
    respond(['error' => 'json'], 400);
}
$action = is_string($in['action'] ?? null) ? $in['action'] : '';

$hostActions = ['slide', 'reveal', 'sync', 'cmd', 'bonus', 'hide', 'reset'];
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
$db = json_decode(substr($body, strlen(GUARD)), true) ?: fresh();

$pid = is_string($in['pid'] ?? null) ? $in['pid'] : '';
$player = $db['players'][$pid] ?? null;
$slide = $db['slide'];
$qid = $slide['qid'] ?? '';
$out = ['ok' => true];

switch ($action) {
    case 'join':
        $name = clean($in['name'] ?? '', 20);
        if ($name === '') {
            respond(['error' => 'Isi nama dulu'], 400);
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
            $db['players'][$pid] = ['name' => $name, 'score' => 0];
        }
        $out = ['pid' => $pid, 'name' => $db['players'][$pid]['name']];
        break;

    case 'state':
        $revealed = isset($db['revealed'][$qid]);
        $view = $slide;
        if (!$revealed) {
            unset($view['answer']);
        }
        $out = [
            'joined' => $player !== null,
            'slide' => $view,
            'revealed' => $revealed,
            'choice' => $db['answers'][$qid][$pid]['c'] ?? null,
            'score' => $player['score'] ?? 0,
        ];
        break;

    case 'answer':
        $choice = $in['choice'] ?? null;
        $valid = $player !== null && $qid !== '' && ($in['qid'] ?? '') === $qid
            && is_int($choice) && $choice >= 0 && $choice < count($slide['options'] ?? [])
            && !isset($db['revealed'][$qid]) && !isset($db['answers'][$qid][$pid]);
        if ($valid) {
            $db['answers'][$qid][$pid] = ['c' => $choice, 't' => time()];
        }
        break;

    case 'word':
        $word = clean($in['text'] ?? '', 24);
        $mine = array_filter($db['words'], fn($w) => $w['pid'] === $pid && $w['prompt'] === ($slide['prompt'] ?? ''));
        if ($player !== null && $slide['type'] === 'word' && $word !== '' && count($mine) < 3) {
            $db['words'][] = ['pid' => $pid, 'text' => $word, 'prompt' => $slide['prompt']];
        }
        break;

    case 'react':
        if ($player !== null && in_array($in['emoji'] ?? '', REACTIONS, true)) {
            $db['reactions'][] = ['id' => ++$db['seq'], 'e' => $in['emoji']];
            $db['reactions'] = array_slice($db['reactions'], -40);
        }
        break;

    case 'slide':
        $type = $in['type'] ?? '';
        if ($type === 'quiz') {
            $db['slide'] = [
                'type' => 'quiz',
                'qid' => clean($in['qid'] ?? '', 12),
                'q' => clean($in['q'] ?? '', 200),
                'options' => array_map(fn($o) => clean($o, 100), array_slice((array) ($in['options'] ?? []), 0, 3)),
                'answer' => (int) ($in['answer'] ?? 0),
                'start' => time(),
            ];
        } elseif ($type === 'word') {
            $db['slide'] = ['type' => 'word', 'prompt' => clean($in['prompt'] ?? '', 120)];
        } else {
            $db['slide'] = ['type' => 'wait'];
        }
        break;

    case 'reveal':
        if ($qid !== '' && ($in['qid'] ?? '') === $qid && !isset($db['revealed'][$qid])) {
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
            $players[] = ['id' => $id, 'name' => $p['name'], 'score' => $p['score']];
        }
        usort($players, fn($a, $b) => $b['score'] <=> $a['score']);
        $words = array_values(array_filter($db['words'], fn($w) => $w['prompt'] === ($in['prompt'] ?? '')));
        $out = [
            'game' => $db['game'],
            'players' => $players,
            'qid' => $qid,
            'tally' => $tally,
            'words' => array_column($words, 'text'),
            'reactions' => $db['reactions'],
            'commands' => $db['commands'],
            'seq' => $db['seq'],
        ];
        break;

    case 'cmd':
        if (in_array($in['cmd'] ?? '', COMMANDS, true)) {
            $db['commands'][] = ['id' => ++$db['seq'], 'c' => $in['cmd']];
            $db['commands'] = array_slice($db['commands'], -20);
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
        $db = fresh();
        $db['seq'] = $seq;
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
