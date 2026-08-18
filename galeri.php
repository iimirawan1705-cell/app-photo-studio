<?php
$page_title = 'Galeri';
require_once __DIR__ . '/includes/header.php';

$kategori_filter = isset($_GET['kategori']) ? $_GET['kategori'] : 'all';
$kategori_list = ['all' => 'Semua', 'Prewedding' => 'Prewedding', 'Wedding' => 'Wedding', 'Engagement' => 'Engagement', 'Portrait' => 'Portrait'];

if ($kategori_filter !== 'all' && array_key_exists($kategori_filter, $kategori_list)) {
    $stmt = $pdo->prepare("SELECT * FROM galeri WHERE kategori = ? ORDER BY id DESC");
    $stmt->execute([$kategori_filter]);
} else {
    $stmt = $pdo->query("SELECT * FROM galeri ORDER BY id DESC");
}
$galeri = $stmt->fetchAll();
?>
<section class="page-hero">
    <div class="container">
        <span class="section-eyebrow">Portofolio</span>
        <h1>Galeri Prewedding</h1>
        <p>Kumpulan karya terbaik dari setiap sesi foto yang pernah kami abadikan.</p>
    </div>
</section>

<section class="section">
    <div class="container">
        <div class="filter-bar">
            <?php foreach ($kategori_list as $key => $label): ?>
                <a href="galeri.php?kategori=<?= $key ?>" class="filter-btn <?= $kategori_filter === $key ? 'active' : '' ?>"><?= $label ?></a>
            <?php endforeach; ?>
        </div>

        <?php if (empty($galeri)): ?>
            <p style="text-align:center; color:var(--text-muted);">Belum ada foto pada kategori ini.</p>
        <?php else: ?>
        <div class="gallery-grid">
            <?php foreach ($galeri as $g): ?>
            <div class="gallery-item" data-category="<?= htmlspecialchars($g['kategori']) ?>">
                <img src="<?= htmlspecialchars($g['gambar']) ?>" alt="<?= htmlspecialchars($g['judul']) ?>">
                <div class="gallery-overlay">
                    <span><?= htmlspecialchars($g['kategori']) ?></span>
                    <h3><?= htmlspecialchars($g['judul']) ?></h3>
                    <?php if ($g['deskripsi']): ?><p style="font-size:0.85rem; color:var(--text-muted); margin-top:6px;"><?= htmlspecialchars($g['deskripsi']) ?></p><?php endif; ?>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
        <?php endif; ?>
    </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>