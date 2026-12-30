<?php
/* API login dan penyimpanan konten portofolio untuk hosting. Butuh PHP 7.4 atau lebih baru dan HTTPS.
   Saat npm run dev, perannya digantikan server/dev-api.js. Jawabannya harus tetap sama. */
declare(strict_types=1);
ini_set('display_errors', '0');
const DATA = __DIR__ . '/data';
const BATAS_COBA = 5;          // salah berturut-turut per alamat IP
const JEDA_KUNCI = 900;        // detik
const DIAM_MAKS = 1800;        // keluar otomatis setelah tidak aktif
const SESI_MAKS = 28800;       // masuk ulang setelah 8 jam
define('SITUS', dirname(__DIR__));
define('KONTEN', SITUS . '/data/konten.json');

header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'");
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');

/* HTTPS wajib, kecuali di komputer sendiri */
$host = (string)($_SERVER['HTTP_HOST'] ?? '');
$https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (string)($_SERVER['SERVER_PORT'] ?? '') === '443' || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
$lokal = in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true) && preg_match('/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/', $host);
if ($https) header('Strict-Transport-Security: max-age=31536000');
elseif (!$lokal) {
    jawab(['pesan' => 'Halaman ini hanya bisa dibuka lewat HTTPS. Buka lagi dengan alamat https://.'], 403);
}

function jalur(string $n): string { return DATA . "/$n.php"; }
/* Data disimpan sebagai file PHP yang langsung berhenti, jadi isinya tidak terbaca dari browser */
function baca(string $n): ?array {
    $s = @file_get_contents(jalur($n));
    if ($s === false) return null;
    $d = json_decode((string)substr($s, (int)strpos($s, "\n") + 1), true);
    return is_array($d) ? $d : null;
}
function tulis_file(string $f, string $isi): void {
    $t = $f . '.' . bin2hex(random_bytes(6)) . '.tmp';
    if (@file_put_contents($t, $isi, LOCK_EX) !== strlen($isi) || !@rename($t, $f)) { @unlink($t); throw new RuntimeException('Folder tidak bisa ditulis. Periksa izin folder di hosting.'); }
}
function tulis(string $n, array $d): void { tulis_file(jalur($n), "<?php http_response_code(404); exit; ?>\n" . json_encode($d)); @chmod(jalur($n), 0600); if (function_exists('opcache_invalidate')) @opcache_invalidate(jalur($n), true); }
function campur(string $sandi): string { return base64_encode(hash('sha384', $sandi, true)); }

/* Batas percobaan per IP. Dihitung sebelum sandi diperiksa supaya percobaan serentak tetap terhitung. */
function coba(bool $hapus = false): int {
    $ip = (string)($_SERVER['REMOTE_ADDR'] ?? '');
    $b = @inet_pton($ip); if ($b !== false && strlen($b) === 16) $ip = bin2hex(substr($b, 0, 8));
    $k = hash('sha256', $ip); $now = time();
    $h = fopen(DATA . '/kunci.lock', 'c'); if (!$h) throw new RuntimeException('Folder data tidak bisa ditulis.');
    flock($h, LOCK_EX);
    $d = array_filter(baca('percobaan') ?? [], function ($x) use ($now) { return $x[1] > $now; });
    $sisa = 0;
    if ($hapus) unset($d[$k]);
    elseif (($d[$k][0] ?? 0) >= BATAS_COBA) $sisa = $d[$k][1] - $now;
    else $d[$k] = [($d[$k][0] ?? 0) + 1, $now + JEDA_KUNCI];
    tulis('percobaan', $d); flock($h, LOCK_UN); fclose($h);
    return $sisa;
}
/* Menolak kalau percobaan sudah habis */
function batasi(): void { if ($s = coba()) jawab(['pesan' => 'Terlalu banyak percobaan. Coba lagi dalam ' . (int)ceil($s / 60) . ' menit.'], 429); }
function kiriman(int $maks): object {
    $s = (string)file_get_contents('php://input', false, null, 0, $maks + 1);
    if (strlen($s) > $maks) jawab(['pesan' => 'Isi terlalu besar.'], 413);
    $d = json_decode($s, false, 32);
    if (!is_object($d)) jawab(['pesan' => 'Isi tidak valid.'], 400);
    return $d;
}
function sandi_lemah(string $s, string $ulang, string $u): ?string {
    if ($s !== $ulang) return 'Kedua kata sandi tidak sama.';
    if (strlen($s) < 12) return 'Kata sandi minimal 12 karakter.';
    if (strlen($s) > 200) return 'Kata sandi maksimal 200 karakter.';
    if (count(array_unique(str_split($s))) < 6 || stripos($s, $u) !== false) return 'Kata sandi terlalu mudah ditebak. Pakai gabungan beberapa kata yang tidak berhubungan.';
    return null;
}
function jawab(array $d, int $kode = 200): void { http_response_code($kode); header('Content-Type: application/json; charset=utf-8'); echo json_encode((object)$d, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }

/* Sesi */
if (!is_dir(DATA . '/sesi')) @mkdir(DATA . '/sesi', 0700, true);
ini_set('session.use_strict_mode', '1'); ini_set('session.use_only_cookies', '1'); ini_set('session.gc_maxlifetime', (string)SESI_MAKS); ini_set('session.gc_probability', '1'); ini_set('session.gc_divisor', '100');
session_save_path(DATA . '/sesi');
session_name($https ? '__Secure-kelola' : 'kelola');
session_set_cookie_params(['lifetime' => 0, 'path' => rtrim(dirname((string)$_SERVER['SCRIPT_NAME']), '/\\') . '/', 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
if (!@session_start()) { jawab(['pesan' => 'Folder api/data tidak bisa ditulis. Periksa izin folder di hosting.'], 500); }
if (empty($_SESSION['csrf'])) $_SESSION['csrf'] = bin2hex(random_bytes(32));

$akun = baca('akun');
if (!$akun && is_file(jalur('akun'))) { jawab(['pesan' => 'File akun rusak.'], 500); }
$now = time();
$masuk = $akun && isset($_SESSION['v']) && hash_equals((string)$akun['v'], (string)$_SESSION['v']) && $now - $_SESSION['akhir'] < DIAM_MAKS && $now - $_SESSION['mulai'] < SESI_MAKS;
if ($masuk) $_SESSION['akhir'] = $now;
elseif (isset($_SESSION['v'])) { unset($_SESSION['v'], $_SESSION['mulai'], $_SESSION['akhir']); }

$post = ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST';
$aksi = is_string($_GET['a'] ?? null) ? $_GET['a'] : '';

try {
    if (!in_array($aksi, $post ? ['setup', 'masuk', 'keluar', 'sandi', 'simpan', 'unggah'] : ['status', 'konten'], true)) jawab(['pesan' => 'Permintaan tidak dikenal.'], 404);
    if (!$masuk && !in_array($aksi, ['status', 'setup', 'masuk'], true)) jawab(['pesan' => 'Sesi sudah berakhir. Silakan masuk lagi.'], 401);
    if ($post && !hash_equals($_SESSION['csrf'], (string)($_SERVER['HTTP_X_TOKEN'] ?? ''))) jawab(['pesan' => 'Token tidak cocok. Muat ulang halaman.'], 403);

    if ($aksi === 'status') {
        if (!$akun && !baca('kode-setup')) tulis('kode-setup', ['kode' => implode('-', str_split(bin2hex(random_bytes(8)), 4))]);
        jawab(['mode' => !$akun ? 'setup' : ($masuk ? 'masuk' : 'login'), 'token' => $_SESSION['csrf']]);
    }
    if ($aksi === 'konten') {
        $s = (string)@file_get_contents(KONTEN); $k = json_decode($s);
        if (!is_object($k)) throw new RuntimeException('File data/konten.json tidak ada atau rusak.');
        jawab(['versi' => hash('sha256', $s), 'konten' => $k]);
    }
    if ($aksi === 'simpan') simpan();
    if ($aksi === 'unggah') unggah();
    if ($aksi === 'keluar') { $_SESSION = []; session_regenerate_id(true); jawab([]); }

    $d = kiriman(10000);
    $isian = function (string $k) use ($d): string { return is_string($d->$k ?? null) ? $d->$k : ''; };
    if ($aksi === 'setup') {
        if ($akun) jawab(['pesan' => 'Akun sudah ada. Silakan masuk.'], 409);
        batasi();
        $kode = baca('kode-setup'); $u = trim($isian('nama'));
        if (!$kode || !hash_equals((string)$kode['kode'], strtolower(trim($isian('kode'))))) jawab(['pesan' => 'Kode setup salah. Lihat isi file api/data/kode-setup.php di hosting.'], 403);
        if (!preg_match('/^[A-Za-z0-9._-]{3,40}$/D', $u)) jawab(['pesan' => 'Nama pengguna 3 sampai 40 karakter: huruf, angka, titik, garis bawah, atau tanda hubung.'], 400);
        if ($m = sandi_lemah($isian('sandi'), $isian('ulang'), $u)) jawab(['pesan' => $m], 400);
        tulis('akun', ['nama' => $u, 'hash' => password_hash(campur($isian('sandi')), PASSWORD_DEFAULT), 'v' => bin2hex(random_bytes(16))]);
        @unlink(jalur('kode-setup')); coba(true); session_regenerate_id(true); jawab([]);
    }
    if ($aksi === 'masuk') {
        if (!$akun) jawab(['pesan' => 'Akun belum dibuat. Muat ulang halaman.'], 409);
        batasi();
        $cocok = password_verify(campur($isian('sandi')), $akun['hash']);
        if (!hash_equals(strtolower($akun['nama']), strtolower(trim($isian('nama')))) || !$cocok) jawab(['pesan' => 'Nama pengguna atau kata sandi salah.'], 403);
        coba(true); session_regenerate_id(true);
        $_SESSION = ['csrf' => bin2hex(random_bytes(32)), 'v' => $akun['v'], 'mulai' => $now, 'akhir' => $now];
        jawab([]);
    }
    if ($aksi === 'sandi') {
        batasi();
        if (!password_verify(campur($isian('lama')), $akun['hash'])) jawab(['pesan' => 'Kata sandi lama salah.'], 403);
        if ($m = sandi_lemah($isian('sandi'), $isian('ulang'), $akun['nama'])) jawab(['pesan' => $m], 400);
        $akun['hash'] = password_hash(campur($isian('sandi')), PASSWORD_DEFAULT); $akun['v'] = bin2hex(random_bytes(16)); tulis('akun', $akun);
        coba(true); session_regenerate_id(true); $_SESSION['v'] = $akun['v']; jawab([]);
    }
} catch (Throwable $x) {
    error_log('kelola: ' . $x->getMessage());
    jawab(['pesan' => $x instanceof RuntimeException ? $x->getMessage() : 'Terjadi kesalahan di server.'], 500);
}

function simpan(): void {
    $d = kiriman(600000); $k = $d->konten ?? null;
    if (!is_object($k)) jawab(['pesan' => 'Isi tidak valid.'], 400);
    $wajib = ['umum', 'pembuka', 'angka', 'tentang', 'layanan', 'pilihan', 'proyek', 'cara_kerja', 'kontak', 'footer'];
    if (array_diff($wajib, array_keys(get_object_vars($k))) || array_diff(array_keys(get_object_vars($k)), $wajib)) jawab(['pesan' => 'Bagian konten tidak lengkap.'], 400);
    $f = KONTEN; $h = fopen(DATA . '/konten.lock', 'c'); if (!$h) throw new RuntimeException('Folder data tidak bisa ditulis.'); flock($h, LOCK_EX);
    $lama = (string)@file_get_contents($f);
    if (!hash_equals(hash('sha256', $lama), (string)($d->versi ?? ''))) jawab(['pesan' => 'Konten sudah diubah dari tempat lain. Salin perubahan Anda, lalu muat ulang halaman.'], 409);
    $baru = json_encode($k, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR) . "\n";
    if ($lama !== '') {
        $c = DATA . '/cadangan'; if (!is_dir($c)) mkdir($c, 0700, true);
        tulis_file($c . '/konten-' . date('Y-m-d-His') . '.json', $lama);
        $semua = glob($c . '/konten-*.json') ?: []; sort($semua); foreach (array_slice($semua, 0, -30) as $x) @unlink($x);
    }
    tulis_file($f, $baru); @chmod($f, 0644); jawab(['versi' => hash('sha256', $baru)]);
}
function unggah(): void {
    $u = $_FILES['file'] ?? null;
    if (!$u || !is_int($u['error'] ?? null)) jawab(['pesan' => 'File terlalu besar untuk hosting ini atau tidak terkirim.'], 400);
    if ($u['error'] === UPLOAD_ERR_INI_SIZE || $u['error'] === UPLOAD_ERR_FORM_SIZE) jawab(['pesan' => 'File melebihi batas ukuran hosting (' . ini_get('upload_max_filesize') . ').'], 413);
    if ($u['error'] !== UPLOAD_ERR_OK || !is_uploaded_file($u['tmp_name'])) jawab(['pesan' => 'File tidak terkirim. Coba lagi.'], 400);
    $jenis = ['image/png' => ['png', 5], 'image/jpeg' => ['jpg', 5], 'image/webp' => ['webp', 5], 'video/mp4' => ['mp4', 20], 'video/webm' => ['webm', 20], 'application/pdf' => ['pdf', 10]];
    $m = (string)(new finfo(FILEINFO_MIME_TYPE))->file($u['tmp_name']);
    if (!isset($jenis[$m])) jawab(['pesan' => 'Jenis file tidak diizinkan. Pakai PNG, JPG, WebP, MP4, WebM, atau PDF.'], 415);
    [$ext, $mb] = $jenis[$m];
    if ($u['size'] > $mb * 1048576) jawab(['pesan' => "Ukuran file maksimal $mb MB."], 413);
    $gambar = strpos($m, 'image/') === 0;
    if ($gambar && !@getimagesize($u['tmp_name'])) jawab(['pesan' => 'Gambar rusak atau tidak dikenali.'], 415);
    $folder = $gambar ? (($_POST['untuk'] ?? '') === 'video' ? 'video' : 'gambar') : ($ext === 'pdf' ? 'dokumen' : 'video');
    $dir = SITUS . '/' . $folder; if (!is_dir($dir) && !mkdir($dir, 0755)) throw new RuntimeException("Folder $folder tidak bisa dibuat.");
    if (!is_file("$dir/.htaccess")) @file_put_contents("$dir/.htaccess", "Options -Indexes\n<FilesMatch \"(?i)\\.(php\\d?|phtml|phar|cgi|pl|py|sh|html?|svg)\$\">\n  Require all denied\n</FilesMatch>\n");
    $n = trim((string)preg_replace('/[^a-z0-9]+/', '-', strtolower(pathinfo((string)$u['name'], PATHINFO_FILENAME))), '-'); $n = substr($n, 0, 60) ?: 'file';
    $a = "$n.$ext"; for ($i = 2; file_exists("$dir/$a"); $i++) $a = "$n-$i.$ext";
    if (!move_uploaded_file($u['tmp_name'], "$dir/$a")) throw new RuntimeException("Folder $folder tidak bisa ditulis.");
    @chmod("$dir/$a", 0644); jawab(['jalur' => "$folder/$a"]);
}
