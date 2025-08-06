# Stupa Absensi

Aplikasi web absensi siswa berbasis React, Vite, dan Supabase. Mendukung manajemen data siswa, pencatatan absensi harian, rekap absensi, ekspor ke Excel, serta autentikasi user (pelatih & pembina).

## Fitur

- **Autentikasi**: Login & registrasi user (role: pelatih, pembina)
- **Manajemen Siswa**: Tambah, edit, hapus data siswa
- **Absensi**: Input absensi harian, edit absensi, detail absensi per tanggal
- **Rekap & Ekspor**: Rekap absensi per tanggal dan ekspor rekap ke file Excel
- **Profil**: Edit profil & password user
- **Proteksi Halaman**: Hanya user login yang bisa mengakses fitur utama

## Teknologi

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Supabase](https://supabase.com/) (Database & Auth)
- [Tailwind CSS](https://tailwindcss.com/) (UI)
- [XLSX](https://github.com/SheetJS/sheetjs) & [file-saver](https://github.com/eligrey/FileSaver.js) (Ekspor Excel)
- [bcryptjs](https://github.com/dcodeIO/bcrypt.js) (Hash password)

## Instalasi

1. **Clone repo**

   ```sh
   git clone https://github.com/username/stupa-absensi.git
   cd stupa-absensi
   ```

2. **Install dependencies**

   ```sh
   npm install
   ```

3. **Jalankan aplikasi**

   ```sh
   npm run dev
   ```

   Akses di [http://localhost:5173](http://localhost:5173)

4. **Konfigurasi Supabase**
   - Edit file [`src/lib/supabase.js`](src/lib/supabase.js) jika ingin menggunakan project Supabase sendiri.

## Struktur Folder

- `src/pages/` — Halaman utama (Login, Register, Dashboard, Siswa, Absensi, dsb)
- `src/components/` — Komponen UI (Header, ProtectedRoute, dsb)
- `src/lib/` — Library eksternal (Supabase client)
- `public/` — Aset publik (ikon, gambar, dsb)

## Database (Supabase)

Tabel utama:

- `users`: { id, nama, username, password, role }
- `siswa`: { id, nama, kelas }
- `absensi`: { id, tanggal, siswa_id, status }

## Lisensi

MIT

---

**Dibuat dengan [Vite](https://vitejs.dev/) + [React](https://react.dev/) + [Supabase](https://supabase.com/)**
