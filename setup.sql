-- ============================================
-- REVZONE - Full Database Setup
-- Run this in Supabase SQL Editor
-- https://supabase.com/dashboard/project/auymsqbphnrqzcartodx/sql/new
-- ============================================

DROP TABLE IF EXISTS artikel CASCADE;
DROP TABLE IF EXISTS penulis CASCADE;
DROP TABLE IF EXISTS kategori_artikel CASCADE;
DROP TABLE IF EXISTS users CASCADE;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(10) NOT NULL DEFAULT 'user',
  theme VARCHAR(20) NOT NULL DEFAULT 'light',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE kategori_artikel (
  id SERIAL PRIMARY KEY,
  nama_kategori VARCHAR(100) NOT NULL,
  keterangan VARCHAR(255)
);

CREATE TABLE penulis (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  nama_lengkap VARCHAR(100) NOT NULL,
  id_users INTEGER REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE artikel (
  id SERIAL PRIMARY KEY,
  hari_tanggal VARCHAR(100) NOT NULL,
  judul VARCHAR(200) NOT NULL,
  isi_artikel TEXT NOT NULL,
  gambar VARCHAR(255),
  id_kategori INTEGER REFERENCES kategori_artikel(id) ON DELETE SET NULL,
  id_penulis INTEGER REFERENCES penulis(id) ON DELETE CASCADE
);

CREATE TABLE komentar (
  id SERIAL PRIMARY KEY,
  id_artikel INTEGER REFERENCES artikel(id) ON DELETE CASCADE,
  id_users INTEGER REFERENCES users(id) ON DELETE CASCADE,
  isi TEXT NOT NULL,
  parent_id INTEGER REFERENCES komentar(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE artikel_tersimpan (
  id_users INTEGER REFERENCES users(id) ON DELETE CASCADE,
  id_artikel INTEGER REFERENCES artikel(id) ON DELETE CASCADE,
  saved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_users, id_artikel)
);

CREATE TABLE artikel_disukai (
  id_users INTEGER REFERENCES users(id) ON DELETE CASCADE,
  id_artikel INTEGER REFERENCES artikel(id) ON DELETE CASCADE,
  liked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id_users, id_artikel)
);

-- Seed data
INSERT INTO users (email, password, role) VALUES
('revzone@admin.com', '$2y$10$1ukD0Rz562mpbqubX9qeXuaqCAw9wvLH/cjA88bpW/in2Dxk7tchS', 'admin'),
('taufiq@gmail.com', '$2y$10$KdTbTso4GZBMCE85IhRR.OqrcXwHzbSI5WmaxzVooFH3hcUQU0jQ6', 'user'),
('ano@gmail.com', '$2y$10$DdAQ3NNvr35CJ50yDPYKS.yQLAxmw7TN/BmNFscePdY5Rf0wHX3n6', 'user'),
('ecky@gmail.com', '$2y$10$bkmpEuzycgcGhxYKjKz/OenRi6lN0JW6gsEoeMAqijSr2lN3x04jC', 'user'),
('naufal@gmail.com', '$2y$10$NpIg5A3B/c8Er2esIm9hkuGgnmJ14PzLpxGoP94aIQldhxjZa26Mi', 'user');

INSERT INTO kategori_artikel (id, nama_kategori, keterangan) VALUES
(1, 'Motor', 'Artikel dengan kata kunci motor'),
(9, 'Moge', 'Motor Gede di atas 400cc'),
(12, 'Sport Cars', 'Mobil sport dengan kecepatan tinggi'),
(13, 'Hypercar', 'Mobil mewah dengan performa tertinggi'),
(29, 'Honda', 'Brand otomotif asal Jepang'),
(30, 'Yamaha', 'Brand motor terkenal dari Jepang'),
(31, 'Kawasaki', 'Brand motor sport dan adventure'),
(32, 'Suzuki', 'Brand otomotif dengan inovasi terbaru'),
(33, 'Toyota', 'Brand mobil terbesar dengan berbagai tipe'),
(34, 'Mazda', 'Mobil dengan performa dan desain sporty'),
(35, 'Daihatsu', 'Mobil compact dan ekonomis'),
(36, 'BMW', 'Mobil premium asal Jerman'),
(37, 'Mercedes-Benz', 'Mobil mewah dengan teknologi canggih'),
(38, 'Ducati', 'Brand motor sport asal Italia');

INSERT INTO penulis (id, username, nama_lengkap, id_users) VALUES
(1, 'RevZone', 'Admin RevZone', 1),
(2, 'Ano', 'Anomali Aneh', 3),
(4, 'Ecky', 'Dewangga Ecky Putra Setiawan', 4),
(17, 'Naufal', 'Naufal Maulana Rafiq', 5),
(19, 'Taufiq', 'Taufiq Luthfi Nurrohim', 2);

SELECT setval('users_id_seq', (SELECT MAX(id) FROM users));
SELECT setval('kategori_artikel_id_seq', (SELECT MAX(id) FROM kategori_artikel));
SELECT setval('penulis_id_seq', (SELECT MAX(id) FROM penulis));
