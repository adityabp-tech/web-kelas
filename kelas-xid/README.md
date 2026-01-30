# 🎓 Website Kelas XI-D

Website modern, estetik, dan responsif untuk kelas XI-D dengan 40 siswa.

## ✨ Fitur Utama

### 1. **Homepage/Hero Section**
- Judul besar "Kelas XI-D" dengan animasi fade-in
- Subjudul "Angkatan 2026 – 40 Siswa"
- Motto kelas dengan styling menarik
- Animasi ringan dan smooth

### 2. **Profil Kelas**
- Informasi wali kelas
- Jumlah siswa (40)
- Lokasi ruang kelas
- Motto kelas "Bersama Tumbuh, Bersama Bersinar"
- Hover effects pada setiap kartu

### 3. **Daftar Siswa**
- 40 siswa dengan nama lengkap dan nomor absen
- Ditampilkan dalam grid yang responsif
- Fitur search/pencarian real-time
- Avatar dengan emoji
- Animasi smooth saat loading

### 4. **Struktur Kelas**
- Ketua Kelas dengan badge ungu
- Wakil Ketua dengan badge biru
- Sekretaris dengan badge pink
- Bendahara dengan badge cyan
- Animasi bounce pada avatar

### 5. **Galeri Kelas**
- 12 item galeri dengan emoji
- Hover effects yang menarik
- Lightbox modal saat diklik
- Efek zoom dan overlay

### 6. **Jadwal Pelajaran**
- Jadwal mingguan (Senin-Jumat)
- 8 jam pelajaran per hari
- Warna berbeda untuk setiap mata pelajaran:
  - 🔵 Matematika (Ungu Indigo)
  - 🟢 Biologi (Hijau)
  - 🟣 Bahasa Inggris (Ungu)
  - 🌸 Sejarah (Pink)
  - 🟠 Olahraga (Orange)
  - 🔵 Fisika (Biru Cyan)
  - ⚫ Istirahat (Abu-abu)
  - Dan lainnya...
- Hover effects pada setiap sel

### 7. **Footer**
- Copyright dan informasi kelas
- Styling gradient yang konsisten

## 🎨 Desain & Styling

### Palet Warna
- **Primary**: #6366f1 (Indigo)
- **Secondary**: #8b5cf6 (Purple)
- **Accent**: #ec4899 (Pink)
- **Light Background**: #f8f9ff
- **Dark Text**: #1e293b
- **Light Text**: #64748b

### Font
- **Primary Font**: Poppins (Google Fonts)
- **Secondary Font**: Inter (Google Fonts)
- Font weights: 300, 400, 500, 600, 700

### Efek & Animasi
✅ Hover effects pada kartu siswa (translateY, scale)
✅ Animasi fade-up pada scroll
✅ Animasi zoom pada struktur kelas
✅ Animasi bounce pada avatar
✅ Smooth transitions di semua elemen
✅ Lightbox modal untuk galeri
✅ Hamburger menu responsive

## 📁 Struktur Folder

```
kelas-xid/
├── index.html          # File HTML utama
├── style.css           # Styling CSS
├── script.js           # JavaScript interaktif
├── assets/
│   └── images/         # Folder untuk gambar
└── README.md           # Dokumentasi ini
```

## 🚀 Cara Menggunakan

### 1. **Setup Awal**
```bash
# Clone atau download folder kelas-xid
# Tidak perlu instalasi atau konfigurasi tambahan

# Buka file index.html di browser
# atau gunakan Live Server di VS Code
```

### 2. **Membuka di Browser**
- **Opsi 1**: Buka `index.html` langsung di browser
- **Opsi 2**: Gunakan Live Server extension di VS Code
- **Opsi 3**: Gunakan Python server:
  ```bash
  python3 -m http.server 8000
  # Buka http://localhost:8000/
  ```

### 3. **Struktur Navigation**
- Click navbar links untuk navigasi smooth scroll
- Hamburger menu muncul otomatis di mobile
- Scroll indicator pada navbar

## 💻 Teknologi yang Digunakan

- **HTML5**: Semantic markup
- **CSS3**: Flexbox, Grid, Gradients, Animations
- **JavaScript (Vanilla)**: Tanpa framework
- **Google Fonts**: Poppins & Inter
- **Responsive Design**: Mobile-first approach

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: < 768px
- **Small Mobile**: < 480px

Semua elemen di-optimalkan untuk setiap ukuran layar.

## ⚙️ Fitur JavaScript

### Fitur Interaktif

1. **Search/Pencarian Siswa**
   - Real-time search berdasarkan nama atau nomor absen
   - Animasi smooth saat filtering

2. **Hamburger Menu**
   - Menu responsive untuk mobile
   - Animasi open/close yang smooth
   - Auto-close saat link diklik

3. **Scroll Animations**
   - Intersection Observer untuk animasi saat scroll
   - Fade-up dan zoom effects
   - Staggered animations

4. **Lightbox Gallery**
   - Click pada galeri item untuk membuka modal
   - Close dengan button atau click di luar
   - Escape key untuk close

5. **Smooth Scroll**
   - Navigasi smooth ke section
   - Account untuk navbar height

6. **Scroll to Top Button**
   - Tombol floating di bottom-right
   - Muncul setelah scroll 300px
   - Hover effects

7. **Active Nav Link**
   - Highlight nav link berdasarkan section aktif
   - Update saat user scroll

## 🎯 Kustomisasi

### Mengubah Data Siswa
Edit di `script.js` bagian `siswaData`:
```javascript
const siswaData = [
    { nomor: 1, nama: "Nama Siswa", avatar: "👨" },
    // Tambahkan atau ubah sesuai kebutuhan
];
```

### Mengubah Galeri
Edit di `script.js` bagian `galeriData`:
```javascript
const galeriData = [
    { emoji: "📚", label: "Belajar Bersama" },
    // Tambahkan atau ubah emoji dan label
];
```

### Mengubah Warna
Edit di `style.css` bagian `:root`:
```css
:root {
    --primary: #6366f1;
    --secondary: #8b5cf6;
    --accent: #ec4899;
    /* ... dan lainnya */
}
```

### Mengubah Jadwal Pelajaran
Edit di `index.html` bagian jadwal table, atau gunakan class `tableName` untuk styling.

## 🔧 Browser Support

- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 Komentar Kode

Semua bagian penting dalam kode sudah diberi komentar untuk memudahkan pemahaman:
- HTML: Comments untuk setiap section
- CSS: Comments untuk setiap kategori styling
- JavaScript: Comments untuk setiap fungsi dan fitur

## 🎓 Konten Contoh

Untuk mendemonstrasikan fitur, website sudah berisi:
- **40 Nama Siswa** dengan nomor absen
- **Struktur Kelas** dengan emoji
- **12 Item Galeri** dengan emoji
- **Jadwal Lengkap** 8 jam pelajaran

## ⚡ Performance

- ✅ Lightweight (tanpa framework)
- ✅ Fast loading time
- ✅ Smooth animations tanpa jank
- ✅ Mobile-optimized
- ✅ Lazy loading support untuk images

## 🎁 Tips & Tricks

1. **Menambah Siswa Baru**
   - Edit array `siswaData` di `script.js`
   - Perbarui nomor absen otomatis

2. **Mengganti Emoji Avatar**
   - Gunakan emoji yang berbeda di property `avatar`
   - Contoh: 👨‍🎓, 👩‍🎓, 🧑‍🎓, dll

3. **Menambah Animasi Custom**
   - Edit keyframes di `style.css`
   - Gunakan `data-aos` attribute untuk trigger otomatis

4. **Integrasi Database**
   - Ganti `siswaData` dengan fetch dari API
   - Update `renderSiswa()` untuk handle data dinamis

## 📄 Lisensi & Credits

Website dibuat dari nol tanpa menggunakan template eksternal.
Free to use dan modify sesuai kebutuhan kelas.

## 👨‍💼 Informasi Kontak & Kredit

**Dibuat untuk**: Kelas XI-D
**Tahun**: 2026
**Status**: Production Ready

---

### Happy Learning! 🚀📚

Jika ada pertanyaan atau saran, silakan edit dan customize sesuai kebutuhan kelas Anda.

*"Bersama Tumbuh, Bersama Bersinar"* ✨
