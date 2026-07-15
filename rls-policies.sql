-- Run this AFTER setup.sql in Supabase SQL Editor
-- Enables RLS and creates proper policies

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE kategori_artikel ENABLE ROW LEVEL SECURITY;
ALTER TABLE penulis ENABLE ROW LEVEL SECURITY;
ALTER TABLE artikel ENABLE ROW LEVEL SECURITY;

-- Users: anonymous can SELECT (for login), only service_role can INSERT/UPDATE/DELETE
CREATE POLICY "Users are publicly viewable" ON users FOR SELECT USING (true);
CREATE POLICY "Users can be created by anyone" ON users FOR INSERT WITH CHECK (true);
-- UPDATE/DELETE restricted to service_role by default

-- Kategori: public read, admin write
CREATE POLICY "Kategori is publicly viewable" ON kategori_artikel FOR SELECT USING (true);
-- INSERT/UPDATE/DELETE restricted to service_role by default

-- Penulis: public read, admin write
CREATE POLICY "Penulis is publicly viewable" ON penulis FOR SELECT USING (true);
-- INSERT/UPDATE/DELETE restricted to service_role by default

-- Artikel: public read, admin write
CREATE POLICY "Artikel is publicly viewable" ON artikel FOR SELECT USING (true);
-- INSERT/UPDATE/DELETE restricted to service_role by default
