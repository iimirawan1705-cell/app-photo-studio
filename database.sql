-- ============================================================
-- IzalLensa - Database Photo Studio & Prewedding
-- Jalankan di phpMyAdmin / MySQL (XAMPP)
-- ============================================================

CREATE DATABASE IF NOT EXISTS photo_studio CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE photo_studio;

-- ---------- Tabel Paket ----------
CREATE TABLE IF NOT EXISTS paket (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    harga BIGINT NOT NULL,
    deskripsi TEXT,
    fitur TEXT,
    populer TINYINT(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- ---------- Tabel Galeri ----------
CREATE TABLE IF NOT EXISTS galeri (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(150) NOT NULL,
    kategori ENUM('Prewedding','Wedding','Engagement','Portrait') NOT NULL DEFAULT 'Prewedding',
    gambar VARCHAR(255) NOT NULL,
    deskripsi TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------- Tabel Booking ----------
CREATE TABLE IF NOT EXISTS booking (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    telepon VARCHAR(20) NOT NULL,
    paket_id INT,
    tanggal_acara DATE,
    lokasi VARCHAR(200),
    pesan TEXT,
    status ENUM('baru','dikonfirmasi','selesai','batal') NOT NULL DEFAULT 'baru',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (paket_id) REFERENCES paket(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- ---------- Tabel Pesan Kontak ----------
CREATE TABLE IF NOT EXISTS pesan (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    subjek VARCHAR(150),
    isi TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ---------- Seed Data Paket ----------
INSERT INTO paket (nama, harga, deskripsi, fitur, populer) VALUES
('Basic', 2500000, 'Paket awal untuk sesi foto prewedding singkat dengan satu lokasi.',
 '1 Lokasi\nDurasi 2 Jam\n50 Foto Editan\n1 Foto Cetak 20R\nAlbum 10 Halaman\nKonsultasi Gaya', 0),
('Prewedding', 4500000, 'Paket favorit untuk sesi prewedding dengan dua lokasi dan lebih banyak hasil foto.',
 '2 Lokasi\nDurasi 4 Jam\n100 Foto Editan\n2 Foto Cetak 20R\nAlbum 20 Halaman\nKonsultasi Gaya & Wardrobe', 1),
('Premium', 7500000, 'Pengalaman prewedding eksklusif dengan tim lengkap dan hasil terbaik.',
 '3 Lokasi\nDurasi 6 Jam\n150+ Foto Editan\nAlbum Premium 30 Halaman\nVideo Behind The Scene\nMake Up Artist', 0),
('Video Sinematik', 5500000, 'Paket video prewedding sinematik untuk melengkapi dokumentasi momen Anda.',
 '1 Lokasi\nDurasi 3-4 Jam\nVideo Sinematik 3-5 Menit\nAlbum Video 5 Menit\nBehind The Scene 1 Menit\nKonsultasi Konsep & Alur', 0);

-- ---------- Seed Data Galeri ----------
INSERT INTO galeri (judul, kategori, gambar, deskripsi) VALUES
('Cinta di Pantai', 'Prewedding', 'assets/images/pre-1.svg', 'Sesi prewedding dengan nuansa sunset di pantai selatan.'),
('Senja di Perbukitan', 'Prewedding', 'assets/images/pre-2.svg', 'Keindahan senja perbukitan menjadi latar cerita cinta.'),
('Kebun Bunga', 'Prewedding', 'assets/images/pre-3.svg', 'Nuansa romantis di tengah hamparan kebun bunga.'),
('Janji di Kota', 'Prewedding', 'assets/images/pre-4.svg', 'Elegansi kota di malam hari bersama pasangan.'),
('I Do', 'Wedding', 'assets/images/wed-1.svg', 'Momen sakral pernikahan diiringi haru dan bahagia.'),
('Tradisi Cinta', 'Wedding', 'assets/images/wed-2.svg', 'Pernikahan adat dengan sentuhan budaya yang kental.'),
('Lamaran Bunga', 'Engagement', 'assets/images/eng-1.svg', 'Momen lamaran penuh haru yang dibalut kelembutan.'),
('Awal Cerita', 'Engagement', 'assets/images/eng-2.svg', 'Kisah pertunangan yang baru saja dimulai.'),
('Wajah Lirih', 'Portrait', 'assets/images/por-1.svg', 'Potret ekspresi dengan pencahayaan dramatis.'),
('Mata Mempelai', 'Portrait', 'assets/images/por-2.svg', 'Detail potret pasangan dengan teknik studio klasik.');