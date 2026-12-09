<?php
// NEXDAN website: handler for the demo-request form on Hostinger (replaces Netlify Forms).
// The form (src/components/ui/DemoForm.astro) posts here; this file saves each request to a CSV
// outside the web root and emails it to TO, then sends the visitor to the thank-you page in their
// language. Without JavaScript the browser still validates; this file validates again.
// scripts/deploy-check.mjs reads FIELDS below and fails the build if the form's fields differ.
declare(strict_types=1);

const TO = 'info@nexdan.sa';
// Must be a mailbox on the domain that Hostinger sends for (hPanel > Emails), or mail is rejected.
const FROM = 'website@nexdan.sa';
const FIELDS = ['language', 'source', 'bot-field', 'interest', 'name', 'email', 'organisation', 'role', 'phone', 'message'];
const INTERESTS = ['claims-review', 'documentation', 'follow-up', 'receptionist', 'solutions', 'other'];
const MAX = ['source' => 300, 'interest' => 40, 'name' => 120, 'email' => 254, 'organisation' => 160, 'role' => 120, 'phone' => 20, 'message' => 2000];
const THANKS = ['ar' => '/contact/thanks/', 'en' => '/en/contact/thanks/'];
const CONTACT = ['ar' => '/contact/', 'en' => '/en/contact/'];
const RATE_MAX = 5;        // requests per IP...
const RATE_WINDOW = 600;   // ...per 10 minutes

header('X-Robots-Tag: noindex, nofollow');
header('Cache-Control: no-store');

$lang = (($_POST['language'] ?? '') === 'en') ? 'en' : 'ar';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
  header('Location: ' . CONTACT['ar'], true, 303);
  exit;
}

// Same-site posts only. The page's host is allowed too, so Hostinger's temporary domain works.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
  $host = strtolower((string) parse_url($origin, PHP_URL_HOST));
  $self = strtolower(preg_replace('/:\d+$/', '', (string) ($_SERVER['HTTP_HOST'] ?? '')));
  if (!in_array($host, ['nexdan.sa', 'www.nexdan.sa', $self], true)) page(403, $lang, 'blocked');
}
if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 20000) page(413, $lang, 'invalid');

// Honeypot: bots fill the hidden field. Thank them and keep nothing.
if (trim((string) ($_POST['bot-field'] ?? '')) !== '') {
  header('Location: ' . THANKS[$lang], true, 303);
  exit;
}

$in = [];
foreach (MAX as $k => $len) {
  $v = $_POST[$k] ?? '';
  if (!is_string($v)) $v = '';
  // Drop control characters (keep line breaks in the message only), then trim and cap the length.
  $v = $k === 'message' ? preg_replace('/[^\P{C}\n]/u', '', str_replace("\r\n", "\n", $v)) : preg_replace('/\p{C}/u', '', $v);
  $in[$k] = mb_substr(trim((string) $v), 0, $len);
}
$ok = in_array($in['interest'], INTERESTS, true)
  && $in['name'] !== ''
  && $in['organisation'] !== ''
  && filter_var($in['email'], FILTER_VALIDATE_EMAIL) !== false
  && ($in['phone'] === '' || preg_match('/^\+?[0-9 ]{6,20}$/', $in['phone']));
if (!$ok) page(422, $lang, 'invalid');

// Rate limit per IP (hashed; the IP itself is not stored).
$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? '');
$rateFile = sys_get_temp_dir() . '/nexdan-form-' . hash('sha256', $ip . __FILE__);
$now = time();
$hits = is_file($rateFile) ? array_filter(array_map('intval', explode(',', (string) @file_get_contents($rateFile))), fn($t) => $t > $now - RATE_WINDOW) : [];
if (count($hits) >= RATE_MAX) page(429, $lang, 'busy');
$hits[] = $now;
@file_put_contents($rateFile, implode(',', $hits), LOCK_EX);

// 1) Save outside the web root (…/domains/nexdan.sa/nexdan-leads/YYYY-MM.csv), so nothing is lost
//    if mail fails. Cells starting with = + - @ are prefixed so spreadsheets don't run them.
$saved = false;
$dir = dirname(__DIR__, 2) . '/nexdan-leads';
if (is_dir($dir) || @mkdir($dir, 0700, true)) {
  $file = $dir . '/' . gmdate('Y-m') . '.csv';
  $isNew = !is_file($file);
  $fh = @fopen($file, 'ab');
  if ($fh && flock($fh, LOCK_EX)) {
    $safe = fn($s) => preg_match('/^[=+\-@\t]/', $s) ? "'" . $s : $s;
    if ($isNew) fputcsv($fh, ['received_utc', 'language', 'interest', 'name', 'email', 'organisation', 'role', 'phone', 'message', 'source'], ',', '"', '');
    $saved = fputcsv($fh, array_map($safe, [gmdate('c'), $lang, $in['interest'], $in['name'], $in['email'], $in['organisation'], $in['role'], $in['phone'], $in['message'], $in['source']]), ',', '"', '') !== false;
    flock($fh, LOCK_UN);
  }
  if ($fh) fclose($fh);
}

// 2) Email it. Reply-To is the visitor, so answering the email reaches them.
$subject = 'Demo request: ' . $in['organisation'] . ' (' . $in['interest'] . ')';
$body = "New request from nexdan.sa\n\n"
  . "Interest: {$in['interest']}\nName: {$in['name']}\nEmail: {$in['email']}\nOrganisation: {$in['organisation']}\n"
  . "Role: {$in['role']}\nPhone: {$in['phone']}\nPage language: {$lang}\nSource: {$in['source']}\n\nMessage:\n{$in['message']}\n";
$headers = [
  'From' => 'NEXDAN website <' . FROM . '>',
  'Reply-To' => $in['email'], // validated above, so it holds no line breaks
  'MIME-Version' => '1.0',
  'Content-Type' => 'text/plain; charset=UTF-8',
  'Content-Transfer-Encoding' => '8bit',
];
$sent = @mail(TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . FROM);

if (!$saved && !$sent) page(500, $lang, 'failed');
header('Location: ' . THANKS[$lang], true, 303);
exit;

function page(int $status, string $lang, string $kind): never {
  $t = [
    'ar' => [
      'invalid' => ['تعذّر إرسال الطلب', 'بعض الحقول المطلوبة ناقصة أو غير صحيحة. ارجع إلى النموذج وتحقق منها.'],
      'busy' => ['طلبات كثيرة', 'وصلتنا عدة طلبات من هذا الاتصال للتو. حاول بعد عشر دقائق.'],
      'blocked' => ['تعذّر إرسال الطلب', 'أرسل الطلب من نموذج موقع نيكسدان.'],
      'failed' => ['تعذّر إرسال الطلب', 'حدث خطأ من جهتنا ولم يُحفظ الطلب.'],
      'back' => 'العودة إلى النموذج', 'mail' => 'أو راسلنا على',
    ],
    'en' => [
      'invalid' => ['We couldn\'t send your request', 'Some required fields are missing or not valid. Go back to the form and check them.'],
      'busy' => ['Too many requests', 'We just received several requests from this connection. Try again in ten minutes.'],
      'blocked' => ['We couldn\'t send your request', 'Send the request from the form on the NEXDAN website.'],
      'failed' => ['We couldn\'t send your request', 'Something went wrong on our side and the request was not saved.'],
      'back' => 'Back to the form', 'mail' => 'Or email us at',
    ],
  ][$lang];
  [$title, $text] = $t[$kind];
  http_response_code($status);
  header('Content-Type: text/html; charset=utf-8');
  $h = fn($s) => htmlspecialchars($s, ENT_QUOTES, 'UTF-8');
  $dir = $lang === 'ar' ? 'rtl' : 'ltr';
  echo "<!doctype html><html lang=\"{$lang}\" dir=\"{$dir}\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">"
    . "<meta name=\"robots\" content=\"noindex\"><title>{$h($title)} | NEXDAN</title>"
    . "<style>body{font:17px/1.6 system-ui,sans-serif;color:#0C1B33;background:#fff;margin:0;padding:12vh 20px}main{max-width:34rem;margin:0 auto}h1{font-size:1.6rem;line-height:1.25;margin:0 0 .5rem}a{color:#1E6B5C}</style></head>"
    . "<body><main><h1>{$h($title)}</h1><p>{$h($text)}</p><p><a href=\"" . CONTACT[$lang] . "\">{$h($t['back'])}</a></p>"
    . "<p>{$h($t['mail'])} <a href=\"mailto:" . TO . "\" dir=\"ltr\">" . TO . "</a></p></main></body></html>";
  exit;
}
