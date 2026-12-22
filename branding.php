<?php
// Bikin semua ukuran logo dan favicon dari satu gambar.
// Pakai: php branding.php <gambar> <folder public>
[$_, $in, $public] = $argv + [null, null, null];
$fail = function (string $m) { fwrite(STDERR, "$m\n"); exit(1); };
if (!function_exists('imagewebp')) $fail('Ekstensi PHP GD dengan dukungan WebP belum ada.');
$info = @getimagesize($in) ?: $fail('File itu bukan gambar yang dikenal.');
if (!in_array($info[2], [IMAGETYPE_PNG, IMAGETYPE_JPEG, IMAGETYPE_WEBP], true)) $fail('Logo harus PNG, JPG, atau WebP.');
if (max($info[0], $info[1]) > 4096) $fail('Logo maksimal 4096 x 4096 piksel.');
if (min($info[0], $info[1]) < 64) $fail('Logo minimal 64 x 64 piksel.');
ini_set('memory_limit', '512M');
$src = @imagecreatefromstring(file_get_contents($in)) ?: $fail('Gambar gagal dibaca.');
imagepalettetotruecolor($src);
$side = min($info[0], $info[1]);
$sx = intdiv($info[0] - $side, 2);
$sy = intdiv($info[1] - $side, 2);

$canvas = function (int $n) {
    $c = imagecreatetruecolor($n, $n);
    imagealphablending($c, false);
    imagesavealpha($c, true);
    imagefill($c, 0, 0, imagecolorallocatealpha($c, 0, 0, 0, 127));
    return $c;
};
$resize = function (int $n) use ($canvas, $src, $side, $sx, $sy) {
    $c = $canvas($n);
    imagecopyresampled($c, $src, 0, 0, $sx, $sy, $n, $n, $side, $side);
    return $c;
};
$png = function ($im): string { ob_start(); imagepng($im, null, 9); return ob_get_clean(); };
$put = function (string $path, string $data) use ($public, $fail) {
    if (file_put_contents("$public/$path", $data) === false) $fail("Gagal menulis $path");
};

ob_start(); imagewebp($resize(640), null, 88); $put('hiyoka/logo.webp', ob_get_clean());

// Versi bulat: potong di ukuran besar, lalu kecilkan supaya tepinya halus.
$big = $resize(384);
$clear = imagecolorallocatealpha($big, 0, 0, 0, 127);
for ($y = 0; $y < 384; $y++) for ($x = 0; $x < 384; $x++)
    if (hypot($x - 191.5, $y - 191.5) > 192) imagesetpixel($big, $x, $y, $clear);
$round = $canvas(96);
imagecopyresampled($round, $big, 0, 0, 0, 0, 96, 96, 384, 384);
$put('hiyoka/logo-round.png', $png($round));

$fixed = ['apple-icon.png' => 192, 'apple-icon-precomposed.png' => 192, 'apple-touch-icon.png' => 180, 'mstile-150x150.png' => 270];
foreach (glob("$public/favicons/*.png") as $f) {
    $n = basename($f);
    $size = $fixed[$n] ?? (preg_match('/-(\d+)x\1\.png$/', $n, $m) ? (int) $m[1] : 0);
    if ($size) $put("favicons/$n", $png($resize($size)));
}

$dir = $body = '';
$sizes = [16, 32, 48];
$offset = 6 + 16 * count($sizes);
foreach ($sizes as $n) {
    $d = $png($resize($n));
    $dir .= pack('CCCCvvVV', $n, $n, 0, 0, 1, 32, strlen($d), $offset);
    $offset += strlen($d);
    $body .= $d;
}
$ico = pack('vvv', 0, 1, count($sizes)) . $dir . $body;
$put('favicons/favicon.ico', $ico);
$put('favicon.ico', $ico);
