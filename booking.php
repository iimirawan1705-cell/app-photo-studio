<?php
$page_title = 'Booking';
require_once __DIR__ . '/includes/header.php';

$stmt = $pdo->query("SELECT * FROM paket ORDER BY harga ASC");
$paket = $stmt->fetchAll();

$success = null;
$error = null;
$old = [
    'nama' => '', 'email' => '', 'telepon' => '', 'paket_id' => '',
    'tanggal_acara' => '', 'lokasi' => '', 'pesan' => ''
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $old = [
        'nama' => trim($_POST['nama'] ?? ''),
        'email' => trim($_POST['email'] ?? ''),
        'telepon' => trim($_POST['telepon'] ?? ''),
        'paket_id' => $_POST['paket_id'] ?? '',
        'tanggal_acara' => trim($_POST['tanggal_acara'] ?? ''),
        'lokasi' => trim($_POST['lokasi'] ?? ''),
        'pesan' => trim($_POST['pesan'] ?? ''),
    ];

    if ($old['nama'] === '' || $old['email'] === '' || $old['telepon'] === '') {
        $error = 'Mohon isi nama, email, dan nomor telepon Anda.';
    } elseif (!filter_var($old['email'], FILTER_VALIDATE_EMAIL)) {
        $error = 'Format email tidak valid.';
    } else {
        $stmt = $pdo->prepare(
            "INSERT INTO booking (nama, email, telepon, paket_id, tanggal_acara, lokasi, pesan)
             VALUES (:nama, :email, :telepon, :paket_id, :tanggal_acara, :lokasi, :pesan)"
        );
        $stmt->execute([
            'nama' => $old['nama'],
            'email' => $old['email'],
            'telepon' => $old['telepon'],
            'paket_id' => $old['paket_id'] !== '' ? $old['paket_id'] : null,
            'tanggal_acara' => $old['tanggal_acara'] !== '' ? $old['tanggal_acara'] : null,
            'lokasi' => $old['lokasi'] !== '' ? $old['lokasi'] : null,
            'pesan' => $old['pesan'] !== '' ? $old['pesan'] : null,
        ]);
        $success = 'Booking Anda berhasil dikirim! Tim kami akan segera menghubungi Anda melalui email atau telepon.';
        $old = array_fill_keys(array_keys($old), '');
    }
}

$selected_paket = isset($_GET['paket']) ? (int)$_GET['paket'] : '';
?>
<section class="page-hero">
    <div class="container">
        <span class="section-eyebrow">Reservasi</span>
        <h1>Booking Sesi Foto</h1>
        <p>Isi formulir di bawah ini untuk menjadwalkan sesi foto prewedding atau kebutuhan studio lainnya.</p>
    </div>
</section>

<section class="section">
    <div class="container">
        <div class="form-card">
            <?php if ($success): ?>
                <div class="alert alert-success"><?= htmlspecialchars($success) ?></div>
            <?php endif; ?>
            <?php if ($error): ?>
                <div class="alert alert-error"><?= htmlspecialchars($error) ?></div>
            <?php endif; ?>

            <form method="post" action="booking.php">
                <div class="form-grid">
                    <div class="form-group">
                        <label for="nama">Nama Lengkap</label>
                        <input type="text" id="nama" name="nama" value="<?= htmlspecialchars($old['nama']) ?>" required>
                    </div>
                    <div class="form-group">
                        <label for="email">Email</label>
                        <input type="email" id="email" name="email" value="<?= htmlspecialchars($old['email']) ?>" required>
                    </div>
                    <div class="form-group">
                        <label for="telepon">No. Telepon / WhatsApp</label>
                        <input type="tel" id="telepon" name="telepon" value="<?= htmlspecialchars($old['telepon']) ?>" required>
                    </div>
                    <div class="form-group">
                        <label for="paket_id">Paket</label>
                        <select id="paket_id" name="paket_id">
                            <option value="">-- Pilih Paket --</option>
                            <?php foreach ($paket as $p): ?>
                                <option value="<?= $p['id'] ?>" <?= $selected_paket == $p['id'] || $old['paket_id'] == $p['id'] ? 'selected' : '' ?>>
                                    <?= htmlspecialchars($p['nama']) ?>
                                </option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                    <div class="form-group">
                        <label for="tanggal_acara">Tanggal Acara</label>
                        <input type="date" id="tanggal_acara" name="tanggal_acara" value="<?= htmlspecialchars($old['tanggal_acara']) ?>">
                    </div>
                    <div class="form-group">
                        <label for="lokasi">Lokasi Sesi</label>
                        <input type="text" id="lokasi" name="lokasi" value="<?= htmlspecialchars($old['lokasi']) ?>" placeholder="Contoh: Pantai Parangtritis">
                    </div>
                    <div class="form-group full">
                        <label for="pesan">Pesan Tambahan</label>
                        <textarea id="pesan" name="pesan" placeholder="Ceritakan kebutuhan & konsep Anda..."><?= htmlspecialchars($old['pesan']) ?></textarea>
                    </div>
                </div>
                <div style="margin-top:22px; text-align:center;">
                    <button type="submit" class="btn btn-gold" style="width:100%;">Kirim Booking</button>
                </div>
            </form>
            <p class="form-note">Data Anda aman dan hanya digunakan untuk keperluan konfirmasi pemesanan.</p>
        </div>
    </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>