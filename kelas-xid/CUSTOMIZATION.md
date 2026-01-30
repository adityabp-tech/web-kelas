# 🎨 Panduan Kustomisasi Website Kelas XI-D

## 📋 Daftar Isi
1. [Mengubah Data Siswa](#mengubah-data-siswa)
2. [Kustomisasi Warna](#kustomisasi-warna)
3. [Mengedit Jadwal Pelajaran](#mengedit-jadwal-pelajaran)
4. [Menambah Galeri](#menambah-galeri)
5. [Informasi Struktur Kelas](#informasi-struktur-kelas)
6. [Menambah Font Custom](#menambah-font-custom)
7. [Troubleshooting](#troubleshooting)

---

## 🧑‍🎓 Mengubah Data Siswa

### Lokasi File
File: `script.js` (baris ~1-45)

### Cara Mengubah

**Contoh Siswa Original:**
```javascript
{ nomor: 1, nama: "Achmad Rifki Pratama", avatar: "👨" },
```

**Mengubah Menjadi:**
```javascript
{ nomor: 1, nama: "Nama Siswa Anda", avatar: "👩" },
```

### Panduan Avatar Emoji

**Pria:**
- 👨 - Pria (umum)
- 🧑 - Orang netral
- 👦 - Anak laki-laki

**Wanita:**
- 👩 - Wanita (umum)
- 👧 - Anak perempuan

**Karakter Khusus:**
- 🤓 - Dengan kacamata
- 😎 - Dengan sunglasses
- 🥸 - Dengan kumis
- 🧔 - Dengan jenggot

### Contoh Lengkap Mengubah 5 Siswa Pertama

```javascript
const siswaData = [
    { nomor: 1, nama: "Budi Santoso", avatar: "👨" },
    { nomor: 2, nama: "Siti Nurhaliza", avatar: "👩" },
    { nomor: 3, nama: "Ahmad Wijaya", avatar: "👨" },
    { nomor: 4, nama: "Dwi Astuti", avatar: "👩" },
    { nomor: 5, nama: "Rendi Hermawan", avatar: "👨" },
    // ... siswa lainnya
];
```

---

## 🎨 Kustomisasi Warna

### Lokasi File
File: `style.css` (baris ~8-18)

### Palet Warna Default
```css
:root {
    --primary: #6366f1;      /* Indigo Ungu */
    --secondary: #8b5cf6;    /* Purple */
    --accent: #ec4899;       /* Pink */
    --light-bg: #f8f9ff;     /* Background Terang */
    --dark-text: #1e293b;    /* Teks Gelap */
    --light-text: #64748b;   /* Teks Terang */
    --white: #ffffff;        /* Putih */
}
```

### Contoh Mengubah Tema ke Biru-Hijau (Fresh)

```css
:root {
    --primary: #0ea5e9;      /* Biru Cyan */
    --secondary: #10b981;    /* Hijau Emerald */
    --accent: #06b6d4;       /* Cyan */
    --light-bg: #f0fdf4;     /* Background Hijau Terang */
    --dark-text: #064e3b;    /* Teks Hijau Gelap */
    --light-text: #6b7280;   /* Teks Netral */
    --white: #ffffff;
}
```

### Contoh Mengubah Tema ke Pink-Oranye (Warm)

```css
:root {
    --primary: #f97316;      /* Orange */
    --secondary: #ec4899;    /* Pink */
    --accent: #f43f5e;       /* Rose */
    --light-bg: #fff7ed;     /* Background Orange Terang */
    --dark-text: #7c2d12;    /* Teks Orange Gelap */
    --light-text: #92400e;
    --white: #ffffff;
}
```

### Tools untuk Mencari Warna HEX
- https://colorpicker.com/
- https://www.google.com/search?q=color+picker
- https://coolors.co/

---

## 📚 Mengedit Jadwal Pelajaran

### Lokasi File
File: `index.html` (baris ~370-420)

### Format Jadwal

**Current Structure:**
```html
<tr>
    <td class="jam">07:00 - 08:00</td>
    <td class="matematika">Matematika</td>
    <td class="biologi">Biologi</td>
    <td class="bahasa-inggris">B. Inggris</td>
    <td class="sejarah">Sejarah</td>
    <td class="olahraga">Olahraga</td>
</tr>
```

### Mengubah Mata Pelajaran

1. **Ubah nama pelajaran:**
   ```html
   <td class="matematika">Matematika</td>
   <!-- Menjadi: -->
   <td class="matematika">MTK Lanjutan</td>
   ```

2. **Ubah warna dengan mengubah class:**
   ```html
   <td class="matematika">Pelajaran Baru</td>
   <!-- Ganti class dari 'matematika' ke salah satu: -->
   <!-- biologi, fisika, kimia, bahasa-inggris, bahasa-indonesia, 
        sejarah, geografi, ekonomi, sosiologi, pkn, agama, seni, olahraga, istirahat -->
   ```

### Daftar Class & Warna yang Tersedia

| Class | Warna | Mata Pelajaran |
|-------|-------|-----------------|
| `matematika` | Ungu Indigo | Matematika |
| `biologi` | Hijau | Biologi |
| `fisika` | Biru Cyan | Fisika |
| `kimia` | Ungu | Kimia |
| `bahasa-inggris` | Purple | Bahasa Inggris |
| `bahasa-indonesia` | Pink | Bahasa Indonesia |
| `sejarah` | Pink | Sejarah |
| `geografi` | Biru | Geografi |
| `ekonomi` | Hijau | Ekonomi |
| `sosiologi` | Purple | Sosiologi |
| `pkn` | Abu-abu | Pendidikan Kewarganegaraan |
| `agama` | Orange | Pendidikan Agama |
| `seni` | Pink | Seni |
| `olahraga` | Orange | Olahraga |
| `istirahat` | Abu-abu | Istirahat |

### Contoh: Menambah Pelajaran Baru

1. Tambahkan CSS di `style.css`:
```css
.jadwal-table .pelajaran-baru {
    background: rgba(139, 92, 246, 0.1);
    color: #8b5cf6;
    font-weight: 600;
}
```

2. Gunakan di HTML:
```html
<td class="pelajaran-baru">Pelajaran Baru</td>
```

---

## 🖼️ Menambah Galeri

### Lokasi File
File: `script.js` (baris ~48-62)

### Format Data Galeri

```javascript
const galeriData = [
    { emoji: "📚", label: "Belajar Bersama" },
    { emoji: "🎓", label: "Wisuda" },
    // ... item lainnya
];
```

### Menambah Item Baru

```javascript
const galeriData = [
    { emoji: "📚", label: "Belajar Bersama" },
    { emoji: "🎓", label: "Wisuda" },
    { emoji: "⚽", label: "Olahraga" },
    // TAMBAHKAN DI SINI:
    { emoji: "🎬", label: "Video Project" },
    { emoji: "🎤", label: "Presentasi" },
];
```

### Emoji yang Cocok untuk Galeri

| Kategori | Emoji | Label |
|----------|-------|-------|
| **Akademik** | 📚 | Belajar |
| | 📖 | Membaca |
| | ✏️ | Tugas |
| | 🖊️ | Ujian |
| **Acara** | 🎉 | Perayaan |
| | 🎊 | Celebration |
| | 🎈 | Pesta |
| | 🎁 | Hadiah |
| **Olahraga** | ⚽ | Sepak Bola |
| | 🏀 | Basket |
| | 🏐 | Volley |
| | 🏸 | Badminton |
| **Seni** | 🎨 | Lukis |
| | 🎭 | Drama |
| | 🎪 | Pertunjukan |
| | 🎬 | Film |
| **Musik** | 🎵 | Musik |
| | 🎶 | Lagu |
| | 🎤 | Karaoke |
| | 🎸 | Gitar |
| **Kepemimpinan** | 👑 | Ketua |
| | ⭐ | Bintang |
| | 🏆 | Juara |
| | 🎖️ | Medali |

---

## 👥 Informasi Struktur Kelas

### Lokasi File
File: `index.html` (baris ~260-290)

### Mengubah Struktur Kelas

**Format Saat Ini:**
```html
<div class="struktur-card ketua">
    <div class="struktur-badge">KETUA</div>
    <div class="struktur-avatar">👑</div>
    <h3>Nama Ketua Kelas</h3>
    <p>Nomor Absen: 15</p>
</div>
```

**Mengubah Nama & Nomor Absen:**
```html
<div class="struktur-card ketua">
    <div class="struktur-badge">KETUA</div>
    <div class="struktur-avatar">👑</div>
    <h3>Budi Santoso</h3>
    <p>Nomor Absen: 5</p>
</div>
```

### Posisi Struktur Kelas

- **Ketua**: Class `ketua`, Emoji: 👑
- **Wakil Ketua**: Class `wakil`, Emoji: ⭐
- **Sekretaris**: Class `sekretaris`, Emoji: 📝
- **Bendahara**: Class `bendahara`, Emoji: 💰

### Menambah Posisi Baru

Jika ingin menambah Humas, Koord. Olahraga, dll:

1. Edit HTML:
```html
<div class="struktur-card humas">
    <div class="struktur-badge">HUMAS</div>
    <div class="struktur-avatar">📣</div>
    <h3>Nama Siswa</h3>
    <p>Nomor Absen: XX</p>
</div>
```

2. Tambahkan CSS di `style.css`:
```css
.struktur-card.humas {
    border-top: 4px solid #f59e0b;
}

.struktur-card.humas .struktur-badge {
    background: #f59e0b;
}
```

---

## ✍️ Menambah Font Custom

### Menggunakan Google Fonts (Default)

Sudah termasuk Poppins & Inter dari Google Fonts.

### Mengganti dengan Font Lain

1. Buka https://fonts.google.com/
2. Pilih font yang diinginkan
3. Copy link embed di bagian `<link>`
4. Paste di `index.html` (baris ~8):

```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

5. Edit CSS di `style.css`:
```css
:root {
    font-family: 'YOUR_FONT', sans-serif;
}
```

### Contoh: Mengganti ke Roboto

```html
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

```css
:root {
    font-family: 'Roboto', sans-serif;
}
```

---

## 🎯 Informasi Profil Kelas

### Lokasi File
File: `index.html` (baris ~150-190)

### Mengubah Informasi Profil

```html
<div class="profil-card">
    <div class="profil-icon">👨‍🏫</div>
    <h3>Wali Kelas</h3>
    <p>Bapak/Ibu Nama Guru</p>
</div>
```

Ubah ke:

```html
<div class="profil-card">
    <div class="profil-icon">👨‍🏫</div>
    <h3>Wali Kelas</h3>
    <p>Bapak Suryadi, S.Pd.</p>
</div>
```

---

## 🔧 Troubleshooting

### ❓ Website tidak menampilkan siswa
**Solusi:** Pastikan file `script.js` terbuka dengan sempurna. Buka browser console (F12) dan cek error.

### ❓ Warna tidak berubah
**Solusi:** 
- Pastikan browser cache di-clear (Ctrl+Shift+Delete)
- Restart browser
- Periksa syntax CSS untuk typo

### ❓ Animasi terlalu cepat/lambat
**Solusi:** Edit duration di CSS:
```css
animation: fadeInUp 0.8s ease-out;
/* Ubah 0.8s menjadi duration yang diinginkan */
```

### ❓ Mobile menu tidak bekerja
**Solusi:** Buka browser console (F12) dan periksa apakah ada JavaScript error. Pastikan `script.js` di-load dengan sempurna.

### ❓ Search siswa tidak bekerja
**Solusi:** Pastikan `siswaData` array sudah di-render di DOM. Buka console dan ketik `siswaData` untuk verifikasi.

### ❓ Jadwal tidak rapi di mobile
**Solusi:** Jadwal table otomatis scroll horizontal di mobile. Jika tetap bermasalah, ubah ukuran font di CSS media query.

---

## 📚 Referensi Kode

### Membuka Console Browser (untuk debugging)
- **Windows/Linux**: Ctrl + Shift + I atau F12
- **Mac**: Cmd + Option + I atau F12
- Pilih tab "Console" untuk melihat error

### Menggunakan Browser Dev Tools
1. Klik kanan → Inspect
2. Cek HTML structure
3. Edit CSS live untuk testing
4. Lihat Network tab untuk loading issues

---

**Happy Customizing! 🚀**

Jika ada pertanyaan, silakan cek kode di `index.html`, `style.css`, atau `script.js` yang sudah diberi komentar lengkap.

*"Bersama Tumbuh, Bersama Bersinar"* ✨
