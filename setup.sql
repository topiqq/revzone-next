-- ============================================
-- REVZONE - Full Database Setup
-- Run this in Supabase SQL Editor
-- https://supabase.com/dashboard/project/auymsqbphnrqzcartodx/sql/new
-- ============================================

DROP TABLE IF EXISTS artikel CASCADE;
DROP TABLE IF EXISTS specs_mobil CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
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
  bio TEXT,
  avatar VARCHAR(255),
  id_users INTEGER REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE artikel (
  id SERIAL PRIMARY KEY,
  hari_tanggal VARCHAR(100) NOT NULL,
  judul VARCHAR(200) NOT NULL,
  isi_artikel TEXT NOT NULL,
  gambar VARCHAR(255),
  views INT DEFAULT 0,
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

CREATE TABLE reviews (
  id SERIAL PRIMARY KEY,
  nama_mobil TEXT NOT NULL,
  spesifikasi TEXT NOT NULL,
  skor INT NOT NULL CHECK (skor >= 0 AND skor <= 100),
  verdict TEXT NOT NULL,
  gambar TEXT,
  id_penulis INT REFERENCES penulis(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE specs_mobil (
  id SERIAL PRIMARY KEY,
  merek VARCHAR(100) NOT NULL,
  model VARCHAR(100) NOT NULL,
  tahun INT,
  mesin VARCHAR(255),
  tenaga VARCHAR(100),
  torsi VARCHAR(100),
  transmisi VARCHAR(100),
  penggerak VARCHAR(50),
  top_speed VARCHAR(50),
  akselerasi VARCHAR(50),
  harga VARCHAR(100),
  gambar VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
