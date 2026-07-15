# REVZONE Design System

## 1. Brand Overview

**REVZONE** adalah website artikel otomotif yang mengangkat berita, review, insight, tips, dan kultur otomotif dengan tampilan modern, cepat, bersih, dan sporty.

Arah visual utama REVZONE adalah:

* Modern automotive media
* Sporty, tajam, dan dinamis
* Clean editorial layout
* Neon performance accent
* Tech-inspired but tetap mudah dibaca

Logo utama sudah menggunakan aset final yang dibuat terpisah. Dokumen ini berfungsi sebagai panduan visual untuk warna, tipografi, layout, komponen UI, dan gaya desain website REVZONE.

---

# 2. Color Palette

## Primary Color Palette

| Role         | Color Name         | HEX       | Usage                                                              |
| ------------ | ------------------ | --------- | ------------------------------------------------------------------ |
| Primary Neon | Revzone Neon Green | `#B8FF2C` | Warna utama untuk highlight, CTA, badge, hover, garis aksen        |
| Accent Neon  | Electric Lime      | `#A4FB02` | Aksen kedua untuk icon, active state, underline, micro interaction |
| Dark Surface | Charcoal Asphalt   | `#2F3430` | Background gelap, teks utama pada area terang, section hero        |
| Neutral Grey | Alloy Silver       | `#CFCFC4` | Border, divider, secondary text, card outline                      |
| Background   | Warm Ivory         | `#F6F5ED` | Background utama website, section terang, area artikel             |

---

## 3. Color Usage Rules

### 3.1 Primary Neon Green — `#B8FF2C`

Gunakan untuk elemen yang perlu menarik perhatian pengguna.

**Digunakan untuk:**

* Tombol utama
* Label kategori aktif
* Garis aksen pada headline
* Hover menu
* Icon kecil
* Badge “Trending”, “Latest”, “Review”
* Highlight pada logo atau elemen brand

**Contoh penggunaan:**

```css
.button-primary {
  background-color: #B8FF2C;
  color: #2F3430;
}
```

---

### 3.2 Accent Neon Lime — `#A4FB02`

Gunakan sebagai warna pendukung yang lebih terang dan agresif.

**Digunakan untuk:**

* Hover state
* Active navigation
* Progress bar
* Icon speedometer
* Thin line decoration
* Indicator artikel populer

**Catatan:**

Jangan terlalu banyak menggunakan warna ini sebagai background besar karena sangat terang. Lebih baik digunakan sebagai detail kecil agar desain tetap premium.

---

### 3.3 Charcoal Asphalt — `#2F3430`

Warna gelap utama untuk menciptakan kesan otomotif, mesin, aspal, dan performance.

**Digunakan untuk:**

* Teks utama
* Hero section
* Footer
* Navbar gelap
* Overlay gambar
* Card artikel premium
* Background untuk kontras neon

**Contoh penggunaan:**

```css
.hero-section {
  background-color: #2F3430;
  color: #F6F5ED;
}
```

---

### 3.4 Alloy Silver — `#CFCFC4`

Warna netral untuk menjaga tampilan tetap bersih dan profesional.

**Digunakan untuk:**

* Border card
* Divider
* Placeholder
* Secondary text
* Background elemen non-prioritas
* Icon pasif

---

### 3.5 Warm Ivory — `#F6F5ED`

Warna background utama agar website tidak terlihat terlalu putih polos.

**Digunakan untuk:**

* Background body
* Section artikel
* Card ringan
* Area dashboard pengguna
* Halaman detail artikel

---

# 4. Recommended Color Combination

## 4.1 Main Website Combination

```css
Background: #F6F5ED
Main Text: #2F3430
Primary Accent: #B8FF2C
Secondary Accent: #A4FB02
Border: #CFCFC4
```

## 4.2 Dark Hero Combination

```css
Background: #2F3430
Headline: #F6F5ED
Accent: #B8FF2C
Secondary Text: #CFCFC4
Button Text: #2F3430
```

## 4.3 Card Article Combination

```css
Card Background: #F6F5ED
Card Border: #CFCFC4
Title: #2F3430
Category Badge: #B8FF2C
Meta Text: #6F746F
```

---

# 5. CSS Color Variables

Gunakan variable berikut agar warna konsisten di seluruh website.

```css
:root {
  --color-primary: #B8FF2C;
  --color-accent: #A4FB02;
  --color-dark: #2F3430;
  --color-neutral: #CFCFC4;
  --color-background: #F6F5ED;

  --color-text-primary: #2F3430;
  --color-text-secondary: #6F746F;
  --color-border: #CFCFC4;
  --color-surface: #FFFFFF;
  --color-surface-warm: #F6F5ED;
}
```

---

# 6. Typography

## 6.1 Font Direction

Tipografi REVZONE harus terasa:

* Sporty
* Modern
* Tajam
* Mudah dibaca
* Cocok untuk media otomotif

---

## 6.2 Recommended Font Pairing

### Primary Display Font

**Font:** `Rajdhani`

**Digunakan untuk:**

* Headline besar
* Judul artikel utama
* Navigasi
* Button
* Badge
* Section title

**Alasan:**

Rajdhani memiliki karakter kotak, tajam, modern, dan cocok dengan nuansa otomotif serta teknologi.

**Recommended weight:**

```text
Rajdhani Medium 500
Rajdhani SemiBold 600
Rajdhani Bold 700
```

---

### Body Font

**Font:** `Inter`

**Digunakan untuk:**

* Isi artikel
* Deskripsi
* Meta artikel
* Form
* Dashboard user
* Paragraf panjang

**Alasan:**

Inter sangat nyaman dibaca untuk artikel panjang dan tetap terlihat modern.

**Recommended weight:**

```text
Inter Regular 400
Inter Medium 500
Inter SemiBold 600
Inter Bold 700
```

---

### Optional Accent Font

**Font:** `Orbitron`

**Digunakan terbatas untuk:**

* Angka statistik
* Label performance
* Speed indicator
* Section kecil yang ingin terlihat futuristik

**Catatan:**

Gunakan Orbitron secukupnya. Jangan digunakan untuk paragraf panjang.

---

# 7. Typography Scale

## Desktop

| Element       | Font     | Size | Weight | Line Height |
| ------------- | -------- | ---: | -----: | ----------: |
| Hero Title    | Rajdhani | 64px |    700 |         1.0 |
| Page Title    | Rajdhani | 48px |    700 |         1.1 |
| Section Title | Rajdhani | 36px |    700 |        1.15 |
| Article Title | Rajdhani | 28px |    700 |         1.2 |
| Card Title    | Rajdhani | 22px |    600 |        1.25 |
| Body Text     | Inter    | 18px |    400 |        1.75 |
| Small Text    | Inter    | 14px |    400 |         1.5 |
| Button Text   | Rajdhani | 16px |    700 |         1.0 |
| Meta Text     | Inter    | 13px |    500 |         1.4 |

---

## Mobile

| Element       | Font     | Size | Weight |
| ------------- | -------- | ---: | -----: |
| Hero Title    | Rajdhani | 40px |    700 |
| Page Title    | Rajdhani | 34px |    700 |
| Section Title | Rajdhani | 28px |    700 |
| Article Title | Rajdhani | 24px |    700 |
| Body Text     | Inter    | 16px |    400 |
| Small Text    | Inter    | 13px |    400 |

---

# 8. Font Import

Gunakan font berikut pada website.

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Rajdhani:wght@500;600;700&family=Orbitron:wght@600;700&display=swap" rel="stylesheet">
```

CSS dasar:

```css
body {
  font-family: 'Inter', sans-serif;
  background-color: var(--color-background);
  color: var(--color-text-primary);
}

h1, h2, h3, h4, h5, h6,
.nav-link,
.button,
.badge {
  font-family: 'Rajdhani', sans-serif;
}
```

---

# 9. Logo Usage

Logo REVZONE menggunakan aset final yang dibuat terpisah.

## 9.1 Logo Placement

Logo dapat digunakan pada:

* Navbar kiri atas
* Footer
* Favicon
* Watermark artikel
* Thumbnail editorial
* Social media profile
* Loading screen

## 9.2 Logo Background

Logo sebaiknya digunakan di atas background berikut:

| Background               | Status                         |
| ------------------------ | ------------------------------ |
| `#F6F5ED`                | Recommended                    |
| `#FFFFFF`                | Recommended                    |
| `#2F3430`                | Recommended untuk versi terang |
| Gambar kendaraan gelap   | Boleh dengan overlay           |
| Background terlalu ramai | Hindari                        |

## 9.3 Clear Space

Berikan ruang kosong minimal sebesar tinggi huruf **R** pada logo di sekeliling logo agar tidak terlihat sesak.

## 9.4 Minimum Size

| Media          | Minimum Width |
| -------------- | ------------: |
| Website Navbar |         120px |
| Mobile Navbar  |          96px |
| Footer         |         140px |
| Favicon/Icon   |          32px |

---

# 10. UI Style Direction

## 10.1 General Style

Gaya visual REVZONE:

```text
Clean
Sporty
Editorial
Automotive
Tech-inspired
Neon accent
High contrast
Sharp edges
Minimal decoration
```

## 10.2 Shape Style

Gunakan bentuk yang sedikit tajam dan dinamis.

```css
--radius-small: 6px;
--radius-medium: 12px;
--radius-large: 20px;
```

Rekomendasi:

* Button: radius 8px sampai 12px
* Card artikel: radius 16px sampai 20px
* Thumbnail: radius 12px sampai 18px
* Badge: radius 999px atau potongan miring

---

# 11. Button System

## 11.1 Primary Button

Digunakan untuk aksi utama seperti “Read Article”, “Explore Reviews”, “Subscribe”.

```css
.button-primary {
  background-color: #B8FF2C;
  color: #2F3430;
  border: 1px solid #B8FF2C;
  font-family: 'Rajdhani', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 14px 24px;
  border-radius: 10px;
}
```

Hover:

```css
.button-primary:hover {
  background-color: #A4FB02;
  border-color: #A4FB02;
}
```

---

## 11.2 Secondary Button

```css
.button-secondary {
  background-color: transparent;
  color: #2F3430;
  border: 1px solid #CFCFC4;
  font-family: 'Rajdhani', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 14px 24px;
  border-radius: 10px;
}
```

Hover:

```css
.button-secondary:hover {
  border-color: #B8FF2C;
  color: #2F3430;
}
```

---

## 11.3 Dark Button

```css
.button-dark {
  background-color: #2F3430;
  color: #F6F5ED;
  border: 1px solid #2F3430;
}
```

---

# 12. Badge System

Badge digunakan untuk kategori artikel, status artikel, atau label konten.

## Example Badge

```css
.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background-color: #B8FF2C;
  color: #2F3430;
  font-family: 'Rajdhani', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 13px;
  padding: 6px 12px;
  border-radius: 999px;
}
```

## Badge Label Examples

```text
LATEST
TRENDING
REVIEW
EV
MODIFICATION
MOTORSPORT
BUYING GUIDE
TECH INSIGHT
```

---

# 13. Article Card Style

## 13.1 Standard Article Card

```css
.article-card {
  background-color: #FFFFFF;
  border: 1px solid #CFCFC4;
  border-radius: 18px;
  overflow: hidden;
}

.article-card-title {
  font-family: 'Rajdhani', sans-serif;
  font-size: 24px;
  font-weight: 700;
  color: #2F3430;
}

.article-card-meta {
  font-family: 'Inter', sans-serif;
  font-size: 13px;
  color: #6F746F;
}
```

## 13.2 Featured Article Card

Featured card boleh menggunakan background gelap.

```css
.featured-card {
  background-color: #2F3430;
  color: #F6F5ED;
  border-radius: 24px;
  overflow: hidden;
}

.featured-card .badge {
  background-color: #B8FF2C;
  color: #2F3430;
}
```

---

# 14. Homepage Layout Direction

## 14.1 Header

Elemen utama:

```text
Logo
Navigation Menu
Search Icon
Login / Profile
CTA Button
```

Contoh menu:

```text
Home
News
Reviews
Features
Guides
EV
Modification
Motorsport
```

## 14.2 Hero Section

Hero section sebaiknya memakai kombinasi:

```text
Dark background
Large automotive image
Neon green accent line
Bold headline
Short description
Primary CTA
Trending sidebar
```

Contoh copywriting:

```text
PERFORMANCE, REDEFINED.
In-depth automotive stories, expert reviews, and the culture that drives us forward.
```

## 14.3 Content Section

Struktur halaman utama:

```text
Hero Article
Latest News
Car Reviews
Motorcycle Reviews
EV Zone
Modification
Buying Guide
Trending Articles
Newsletter CTA
```

---

# 15. Navigation Style

```css
.navbar {
  background-color: #F6F5ED;
  border-bottom: 1px solid #CFCFC4;
}

.nav-link {
  font-family: 'Rajdhani', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #2F3430;
}

.nav-link:hover,
.nav-link.active {
  color: #A4FB02;
}
```

Tambahkan underline neon untuk menu aktif:

```css
.nav-link.active::after {
  content: "";
  display: block;
  height: 3px;
  background-color: #B8FF2C;
  margin-top: 6px;
}
```

---

# 16. Image Style

Gaya gambar untuk REVZONE:

* High contrast
* Automotive detail shot
* Speed/motion blur
* Clean editorial crop
* Dominan mobil, motor, interior, mesin, jalan, garasi, track
* Gunakan overlay gelap untuk gambar hero

## Image Treatment

```css
.image-overlay {
  background: linear-gradient(
    90deg,
    rgba(47, 52, 48, 0.92),
    rgba(47, 52, 48, 0.35)
  );
}
```

---

# 17. Icon Style

Gunakan icon yang:

* Outline
* Minimal
* Sedikit angular
* Tidak terlalu bulat
* Cocok dengan tema otomotif

Icon yang cocok:

```text
Speedometer
Wheel
Engine
Bolt
Search
Bookmark
Share
Comment
Calendar
Clock
Arrow Right
```

Warna icon:

```css
.icon-primary {
  color: #B8FF2C;
}

.icon-dark {
  color: #2F3430;
}

.icon-muted {
  color: #CFCFC4;
}
```

---

# 18. Spacing System

Gunakan spacing konsisten:

```css
--space-4: 4px;
--space-8: 8px;
--space-12: 12px;
--space-16: 16px;
--space-24: 24px;
--space-32: 32px;
--space-48: 48px;
--space-64: 64px;
--space-96: 96px;
```

Rekomendasi:

```text
Section padding desktop: 80px - 120px
Section padding mobile: 48px - 64px
Card padding: 20px - 32px
Button padding: 14px 24px
Article content width: 720px - 840px
```

---

# 19. Article Detail Page

## 19.1 Article Header

Isi:

```text
Category Badge
Article Title
Short Excerpt
Author
Published Date
Reading Time
Featured Image
```

## 19.2 Article Body

Gaya teks:

```css
.article-body {
  max-width: 780px;
  margin: 0 auto;
  font-family: 'Inter', sans-serif;
  font-size: 18px;
  line-height: 1.75;
  color: #2F3430;
}

.article-body h2 {
  font-family: 'Rajdhani', sans-serif;
  font-size: 34px;
  font-weight: 700;
  margin-top: 48px;
}
```

## 19.3 Reading Experience

Wajib nyaman untuk artikel panjang:

```text
Readable line-height
Large paragraph spacing
Clear heading hierarchy
Sticky table of contents optional
Related articles at bottom
Share and bookmark buttons
```

---

# 20. User Dashboard Style

Dashboard pengguna REVZONE dapat memakai gaya clean dengan aksen neon.

## Menu Dashboard

```text
Profile
Saved Articles
Reading History
Notifications
Content Preferences
Appearance
Account Security
```

## Dashboard Card

```css
.dashboard-card {
  background-color: #FFFFFF;
  border: 1px solid #CFCFC4;
  border-radius: 18px;
  padding: 24px;
}
```

Active menu:

```css
.dashboard-menu-item.active {
  background-color: #B8FF2C;
  color: #2F3430;
}
```

---

# 21. Dark Mode Direction

Jika website mendukung dark mode:

```css
[data-theme="dark"] {
  --color-background: #2F3430;
  --color-surface: #3A403B;
  --color-text-primary: #F6F5ED;
  --color-text-secondary: #CFCFC4;
  --color-border: #555B56;
}
```

Dark mode harus tetap memakai neon green sebagai accent.

---

# 22. Design Do and Don’t

## Do

* Gunakan neon green sebagai aksen utama.
* Gunakan charcoal untuk kesan otomotif premium.
* Pakai background ivory agar website terasa bersih.
* Gunakan typography tegas dan mudah dibaca.
* Buat layout lega dengan banyak white space.
* Gunakan gambar otomotif berkualitas tinggi.
* Gunakan badge dan garis aksen secara konsisten.

## Don’t

* Jangan memakai neon green terlalu banyak dalam satu halaman.
* Jangan memakai background penuh neon.
* Jangan membuat teks panjang berwarna neon.
* Jangan menggunakan terlalu banyak efek glow.
* Jangan memakai font dekoratif untuk isi artikel.
* Jangan membuat layout terlalu ramai seperti poster balap.
* Jangan mencampur terlalu banyak warna tambahan.

---

# 23. Sample Component Preview

## Hero Section Copy

```text
PERFORMANCE, REDEFINED.

In-depth automotive stories, expert reviews, and the culture that drives us forward.

[READ FEATURE]
```

## Article Card Copy

```text
LATEST REVIEW

Toyota GR Yaris 2026: Small Body, Serious Performance

A compact hot hatch built for drivers who still believe in raw mechanical feel.

8 MIN READ
```

## Newsletter CTA Copy

```text
JOIN THE REVZONE GARAGE

Dapatkan insight otomotif terbaru, review kendaraan, dan tren industri langsung ke inbox kamu.

[SUBSCRIBE NOW]
```

---

# 24. Final Brand Feel

REVZONE harus terasa seperti media otomotif modern yang cepat, tajam, dan kredibel.

Secara visual, REVZONE membawa kesan:

```text
Neon performance
Clean automotive editorial
Dark asphalt contrast
Sharp typography
Modern enthusiast culture
```

Palet final:

```text
#B8FF2C — Primary Neon Green
#A4FB02 — Electric Lime Accent
#2F3430 — Charcoal Asphalt
#CFCFC4 — Alloy Silver
#F6F5ED — Warm Ivory
```

Font final:

```text
Headline: Rajdhani
Body: Inter
Accent Optional: Orbitron
```

---

# Appearance Theme — REVZONE

REVZONE menggunakan dua mode tampilan utama:

1. **Light Mode**
2. **Dark Mode**

Light Mode menjadi tampilan default utama website karena lebih nyaman untuk membaca artikel panjang. Dark Mode digunakan sebagai alternatif untuk pengguna yang menyukai tampilan gelap, sporty, dan lebih terasa otomotif.

---

# 1. Light Mode

## 1.1 Theme Concept

Light Mode adalah tampilan utama REVZONE dengan nuansa bersih, modern, editorial, dan mudah dibaca.

Mode ini cocok untuk:

* Halaman utama
* Halaman artikel
* Dashboard pengguna
* Reading mode
* Halaman kategori
* Search result

## 1.2 Light Mode Color Token

```css
:root,
[data-theme="light"] {
  --color-primary: #B8FF2C;
  --color-accent: #A4FB02;

  --color-background: #F6F5ED;
  --color-surface: #FFFFFF;
  --color-surface-soft: #F0EFE6;

  --color-text-primary: #2F3430;
  --color-text-secondary: #6F746F;
  --color-text-muted: #9A9D94;

  --color-border: #CFCFC4;
  --color-divider: #DDDCD3;

  --color-navbar: #F6F5ED;
  --color-footer: #2F3430;

  --color-button-primary-bg: #B8FF2C;
  --color-button-primary-text: #2F3430;

  --color-card-bg: #FFFFFF;
  --color-card-border: #CFCFC4;

  --color-hero-bg: #2F3430;
  --color-hero-text: #F6F5ED;
}
```

## 1.3 Light Mode Usage

Light Mode menggunakan:

```text
Background utama: Warm Ivory
Card: White
Text utama: Charcoal Asphalt
Accent: Neon Green
Border: Alloy Silver
```

Light Mode harus terasa:

```text
Clean
Editorial
Modern
Readable
Professional
Sporty but not too aggressive
```

---

# 2. Dark Mode

## 2.1 Theme Concept

Dark Mode adalah tampilan alternatif REVZONE dengan nuansa lebih sporty, agresif, premium, dan cocok untuk pengguna yang menyukai tampilan otomotif gelap.

Dark Mode cocok untuk:

* Pengguna malam hari
* Artikel panjang
* Dashboard pengguna
* Halaman review kendaraan
* Halaman motorsport
* Halaman EV atau performance content

## 2.2 Dark Mode Color Token

```css
[data-theme="dark"] {
  --color-primary: #B8FF2C;
  --color-accent: #A4FB02;

  --color-background: #1E221F;
  --color-surface: #2F3430;
  --color-surface-soft: #3A403B;

  --color-text-primary: #F6F5ED;
  --color-text-secondary: #CFCFC4;
  --color-text-muted: #9A9D94;

  --color-border: #4A504B;
  --color-divider: #3F4540;

  --color-navbar: #1E221F;
  --color-footer: #161A17;

  --color-button-primary-bg: #B8FF2C;
  --color-button-primary-text: #2F3430;

  --color-card-bg: #2F3430;
  --color-card-border: #4A504B;

  --color-hero-bg: #161A17;
  --color-hero-text: #F6F5ED;
}
```

## 2.3 Dark Mode Usage

Dark Mode menggunakan:

```text
Background utama: Deep Charcoal
Card: Charcoal Asphalt
Text utama: Warm Ivory
Accent: Neon Green
Border: Dark Alloy
```

Dark Mode harus terasa:

```text
Sporty
Premium
Automotive
High contrast
Modern
Not too dark
```

---

# 3. Appearance Setting UI

Pada dashboard pengguna, menu Appearance dapat dibuat seperti ini:

```text
Appearance

Theme
○ Light
○ Dark
○ Use System Preference

Preview
[ Light Preview Card ]
[ Dark Preview Card ]

Reading Comfort
- Reduce Motion
- High Contrast Mode
- Compact Layout
```

Namun untuk tahap awal, cukup gunakan:

```text
Appearance

Theme
○ Light
○ Dark
```

Jika ingin lebih profesional, tambahkan opsi:

```text
Use system preference
```

Artinya tema website akan mengikuti pengaturan perangkat pengguna.

---

# 4. Theme Naming

Gunakan nama yang sederhana dan mudah dipahami pengguna.

| Display Name | Internal Value | Description           |
| ------------ | -------------- | --------------------- |
| Light        | `light`        | Tampilan terang utama |
| Dark         | `dark`         | Tampilan gelap sporty |

Alternatif nama yang lebih branded:

| Display Name | Internal Value |
| ------------ | -------------- |
| Light Mode   | `light`        |
| Night Drive  | `dark`         |

Rekomendasi final:

```text
Light Mode
Night Drive
```

Nama **Night Drive** cocok untuk REVZONE karena terasa otomotif, keren, dan tetap mudah dimengerti.

---

# 5. Component Behavior

## 5.1 Body

```css
body {
  background-color: var(--color-background);
  color: var(--color-text-primary);
}
```

## 5.2 Navbar

```css
.navbar {
  background-color: var(--color-navbar);
  border-bottom: 1px solid var(--color-border);
}

.nav-link {
  color: var(--color-text-primary);
}

.nav-link:hover,
.nav-link.active {
  color: var(--color-primary);
}
```

## 5.3 Card

```css
.card {
  background-color: var(--color-card-bg);
  border: 1px solid var(--color-card-border);
  color: var(--color-text-primary);
}
```

## 5.4 Button

```css
.button-primary {
  background-color: var(--color-button-primary-bg);
  color: var(--color-button-primary-text);
  border: 1px solid var(--color-button-primary-bg);
}

.button-primary:hover {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
}
```

## 5.5 Article Body

```css
.article-body {
  color: var(--color-text-primary);
}

.article-body p {
  color: var(--color-text-primary);
}

.article-meta {
  color: var(--color-text-secondary);
}
```

---

# 6. Theme Transition

Agar pergantian tema terasa halus:

```css
body,
.navbar,
.card,
.button,
.article-body {
  transition:
    background-color 0.25s ease,
    color 0.25s ease,
    border-color 0.25s ease;
}
```

---

# 7. Recommended Default Theme

Default theme REVZONE:

```text
Light Mode
```

Alasannya:

* Lebih nyaman untuk membaca artikel panjang
* Lebih bersih untuk website editorial
* Lebih aman untuk tampilan umum
* Lebih cocok untuk homepage dan kategori artikel

Dark Mode tetap disediakan sebagai pilihan pengguna.

---

# 8. Final Appearance Direction

REVZONE memiliki dua tema utama:

```text
Light Mode
- Clean
- Editorial
- Readable
- Professional

Night Drive
- Dark
- Sporty
- Premium
- Automotive
```

Keduanya tetap memakai warna brand utama:

```text
Primary: #B8FF2C
Accent: #A4FB02
Dark: #2F3430
Neutral: #CFCFC4
Background: #F6F5ED
```
