<?php
$page_title = 'Kontak';
require_once __DIR__ . '/includes/header.php';

$success = null;
$error = null;
$old = ['nama' => '', 'email' => '', 'subjek' => '', 'isi' => ''];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $old = [
        'nama' => trim($_POST['nama'] ?? ''),
        'email' => trim($_POST['email'] ?? ''),
        'subjek' => trim($_POST['subjek'] ?? ''),
        'isi' => trim($_POST['isi'] ?? ''),
    ];

    if ($old['nama'] === '' || $old['email'] === '' || $old['isi'] === '') {
        $error = 'Mohon isi nama, email, dan isi pesan.';
    } elseif (!filter_var($old['email'], FILTER_VALIDATE_EMAIL)) {
        $error = 'Format email tidak valid.';
    } else {
        $stmt = $pdo->prepare("INSERT INTO pesan (nama, email, subjek, isi) VALUES (:nama, :email, :subjek, :isi)");
        $stmt->execute([
            'nama' => $old['nama'],
            'email' => $old['email'],
            'subjek' => $old['subjek'] !== '' ? $old['subjek'] : null,
            'isi' => $old['isi'],
        ]);
        $success = 'Pesan Anda berhasil terkirim. Kami akan membalas secepatnya.';
        $old = array_fill_keys(array_keys($old), '');
    }
}
?>
<section class="page-hero">
    <div class="container">
        <span class="section-eyebrow">Hubungi Kami</span>
        <h1>Kontak & Informasi</h1>
        <p>Konsultasi gratis seputar paket, konsep, dan jadwal sesi foto Anda.</p>
    </div>
</section>

<section class="section">
    <div class="container">
        <div class="contact-grid">
            <div class="contact-info">
                <h2>Kami Siap Membantu</h2>
                <p>Jangan ragu menghubungi kami melalui berbagai kanal berikut, atau kirimkan pesan langsung melalui formulir.</p>

                <div class="contact-item">
                    <div class="feature-icon">📍</div>
                    <div>
                        <h4>Alamat Studio</h4>
                        <p>Jl. Kenanga No. 12, Yogyakarta 55131</p>
                    </div>
                </div>
                <div class="contact-item">
                    <div class="feature-icon">📞</div>
                    <div>
                        <h4>Telepon / WhatsApp</h4>
                        <a href="tel:+6281234567890">+62 812-3456-7890</a>
                    </div>
                </div>
                <div class="contact-item">
                    <div class="feature-icon">✉️</div>
                    <div>
                        <h4>Email</h4>
                        <a href="mailto:halo@izallensa.id">halo@izallensa.id</a>
                    </div>
                </div>
                <div class="contact-item">
                    <div class="feature-icon">🕘</div>
                    <div>
                        <h4>Jam Operasional</h4>
                        <p>Senin - Sabtu, 09.00 - 18.00 WIB</p>
                    </div>
                </div>

                <div class="map-wrap">
                    <iframe src="https://www.google.com/maps?q=Yogyakarta&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Lokasi IzalLensa"></iframe>
                </div>
            </div>

            <div class="form-card" style="margin:0;">
                <?php if ($success): ?>
                    <div class="alert alert-success"><?= htmlspecialchars($success) ?></div>
                <?php endif; ?>
                <?php if ($error): ?>
                    <div class="alert alert-error"><?= htmlspecialchars($error) ?></div>
                <?php endif; ?>

                <h3 style="margin-bottom:18px;">Kirim Pesan</h3>
                <form method="post" action="kontak.php">
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="nama">Nama</label>
                            <input type="text" id="nama" name="nama" value="<?= htmlspecialchars($old['nama']) ?>" required>
                        </div>
                        <div class="form-group">
                            <label for="email">Email</label>
                            <input type="email" id="email" name="email" value="<?= htmlspecialchars($old['email']) ?>" required>
                        </div>
                        <div class="form-group full">
                            <label for="subjek">Subjek</label>
                            <input type="text" id="subjek" name="subjek" value="<?= htmlspecialchars($old['subjek']) ?>" placeholder="Contoh: Tanya paket prewedding">
                        </div>
                        <div class="form-group full">
                            <label for="isi">Pesan</label>
                            <textarea id="isi" name="isi" required placeholder="Tulis pesan Anda di sini..."><?= htmlspecialchars($old['isi']) ?></textarea>
                        </div>
                    </div>
                    <div style="margin-top:22px;">
                        <button type="submit" class="btn btn-gold" style="width:100%;">Kirim Pesan</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>