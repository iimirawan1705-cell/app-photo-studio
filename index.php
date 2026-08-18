<?php
require_once __DIR__ . '/includes/header.php';

$stmt = $pdo->query("SELECT * FROM galeri ORDER BY RAND() LIMIT 4");
$galeri = $stmt->fetchAll();

$stmt = $pdo->query("SELECT * FROM paket ORDER BY harga ASC");
$paket = $stmt->fetchAll();
?>
<section class="hero">
    <img src="assets/images/hero.svg" alt="" class="hero-bg-img">
    <div class="container hero-inner">
        <span class="hero-eyebrow">Photo Studio & Prewedding</span>
        <h1>Mengabadikan Cinta dalam <em>Bingkai Abadi</em></h1>
        <p>Sesuaikan momen paling berharga Anda dengan sentuhan artistik profesional. Dari sesi prewedding hingga hasil editan yang memukau, kami hadir untuk cerita Anda.</p>
        <div class="hero-actions">
            <a href="booking.php" class="btn btn-gold">Booking Sekarang</a>
            <a href="galeri.php" class="btn btn-outline">Lihat Galeri</a>
        </div>
    </div>
</section>

<section class="section">
    <div class="container">
        <div class="section-head">
            <span class="section-eyebrow">Layanan Kami</span>
            <h2>Kenapa Memilih IzalLensa?</h2>
            <p>Tim profesional dengan pengalaman bertahun-tahun di bidang fotografi, videografi, pernikahan, dan prewedding.</p>
        </div>
        <div class="feature-grid">
            <div class="feature-card">
                <div class="feature-icon">📷</div>
                <h3>Fotografer &amp; Videografer</h3>
                <p>Bukan hanya foto, kami juga menyediakan videografer berpengalaman untuk dokumentasi prewedding &amp; pernikahan yang sinematik.</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">🎞️</div>
                <h3>Peralatan Lengkap</h3>
                <p>Kamera full-frame, lighting studio, hingga properti pendukung sesi foto.</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">🎨</div>
                <h3>Pengeditan Eksklusif</h3>
                <p>Hasil editan dengan sentuhan warna alami namun tetap cinematic dan elegan.</p>
            </div>
            <div class="feature-card">
                <div class="feature-icon">💻</div>
                <h3>Editor Foto Online</h3>
                <p>Preview hasil langsung via editor foto online sebelum sesi resmi dilakukan.</p>
            </div>
        </div>
    </div>
</section>

<?php if ($galeri): ?>
<section class="section" style="padding-top:0;">
    <div class="container">
        <div class="section-head">
            <span class="section-eyebrow">Portofolio</span>
            <h2>Galeri Terbaru</h2>
            <p>Beberapa karya terbaik dari sesi prewedding dan pernikahan klien kami.</p>
        </div>
        <div class="gallery-grid">
            <?php foreach ($galeri as $g): ?>
            <div class="gallery-item">
                <img src="<?= htmlspecialchars($g['gambar']) ?>" alt="<?= htmlspecialchars($g['judul']) ?>">
                <div class="gallery-overlay">
                    <span><?= htmlspecialchars($g['kategori']) ?></span>
                    <h3><?= htmlspecialchars($g['judul']) ?></h3>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
        <p style="text-align:center; margin-top:36px;">
            <a href="galeri.php" class="btn btn-outline">Lihat Semua Galeri</a>
        </p>
    </div>
</section>
<?php endif; ?>

<?php if ($paket): ?>
<section class="section" style="padding-top:0;">
    <div class="container">
        <div class="section-head">
            <span class="section-eyebrow">Paket & Harga</span>
            <h2>Pilih Paket Prewedding Anda</h2>
            <p>Konsultasi gratis untuk setiap paket. Hubungi kami untuk penawaran harga terbaik.</p>
        </div>
        <div class="package-grid">
            <?php foreach ($paket as $p): ?>
            <div class="package-card <?= $p['populer'] ? 'featured' : '' ?>">
                <?php if ($p['populer']): ?><span class="featured-badge">Terpopuler</span><?php endif; ?>
                <h3><?= htmlspecialchars($p['nama']) ?></h3>
                <p class="pkg-price-note">Harga menyesuaikan kebutuhan &amp; lokasi. Hubungi kami untuk penawaran terbaik.</p>
                <p class="pkg-desc"><?= htmlspecialchars($p['deskripsi']) ?></p>
                <ul class="package-features">
                    <?php foreach (explode("\n", $p['fitur']) as $fitur): if (trim($fitur) === '') continue; ?>
                        <li><?= htmlspecialchars($fitur) ?></li>
                    <?php endforeach; ?>
                </ul>
                <a href="booking.php?paket=<?= $p['id'] ?>" class="btn btn-gold" style="width:100%;">Pilih Paket</a>
            </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>
<?php endif; ?>

<section class="section" style="padding-top:0;">
    <div class="container">
        <div class="cta-band">
            <h2>Siap Mengabadikan Momen Terbaik Anda?</h2>
            <p>Jadwalkan sesi foto prewedding Anda hari ini dan dapatkan penawaran spesial.</p>
            <a href="booking.php" class="btn btn-gold">Booking Sekarang</a>
        </div>
    </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>