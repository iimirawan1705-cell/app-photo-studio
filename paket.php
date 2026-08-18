<?php
$page_title = 'Paket & Harga';
require_once __DIR__ . '/includes/header.php';

$stmt = $pdo->query("SELECT * FROM paket ORDER BY harga ASC");
$paket = $stmt->fetchAll();
?>
<section class="page-hero">
    <div class="container">
        <span class="section-eyebrow">Paket & Harga</span>
        <h1>Paket Photo Studio</h1>
        <p>Pilih paket yang sesuai dengan kebutuhan Anda. Semua paket sudah termasuk fotografer profesional dan hasil editan.</p>
    </div>
</section>

<section class="section">
    <div class="container">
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
                <a href="booking.php?paket=<?= $p['id'] ?>" class="btn btn-gold" style="width:100%;">Booking Paket Ini</a>
            </div>
            <?php endforeach; ?>
        </div>
        <p style="text-align:center; color:var(--text-muted); margin-top:36px; font-size:0.92rem;">
            * Harga dapat berbeda tergantung lokasi dan kebutuhan. Hubungi kami untuk penawaran khusus.
        </p>
    </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>