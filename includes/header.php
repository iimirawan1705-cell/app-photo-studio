<?php
if (!defined('DB_OK')) {
    require __DIR__ . '/../config/database.php';
}
$current_page = basename($_SERVER['PHP_SELF']);
$nav_items = [
    'index.php'   => 'Beranda',
    'galeri.php'  => 'Galeri',
    'paket.php'   => 'Paket & Harga',
    'editor.php'  => 'Editor Foto',
    'booking.php' => 'Booking',
    'kontak.php'  => 'Kontak',
];
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= $page_title ?? 'IzalLensa' ?> | IzalLensa</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
<header class="site-header">
    <div class="container header-inner">
        <a href="index.php" class="brand">
            <span class="brand-mark">I</span>
            <span class="brand-text">Izal<span>Lensa</span></span>
        </a>
        <nav class="main-nav" id="mainNav">
            <?php foreach ($nav_items as $file => $label): ?>
                <a href="<?= $file ?>" class="nav-link <?= $current_page === $file ? 'active' : '' ?>"><?= $label ?></a>
            <?php endforeach; ?>
        </nav>
        <a href="booking.php" class="btn btn-gold nav-cta">Booking Sekarang</a>
        <button class="nav-toggle" id="navToggle" aria-label="Menu">
            <span></span><span></span><span></span>
        </button>
    </div>
</header>
<main>