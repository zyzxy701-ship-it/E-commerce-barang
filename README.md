# Shopee Clone Fullstack

Aplikasi E-Commerce lengkap (Clone Shopee) dengan fitur User, Admin, dan sistem CRUD.

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Lucide React
- **Backend:** Node.js, Express.js
- **Database:** SQLite (via Prisma ORM)
- **Auth:** JWT & Bcrypt

## Cara Menjalankan Aplikasi

1.  **Install Dependencies:**
    Buka terminal di root folder dan jalankan:
    ```bash
    npm run install-all
    ```

2.  **Jalankan Aplikasi:**
    Di terminal root, jalankan:
    ```bash
    npm run dev
    ```
    - Frontend akan berjalan di: `http://localhost:5173`
    - Backend akan berjalan di: `http://localhost:5000`

## Akun Demo
Anda bisa mendaftar akun baru melalui halaman **Daftar**.
Pilih role **Penjual (Admin)** untuk mengakses Dashboard Admin dan melakukan CRUD produk.

## Fitur
- [x] Login & Register (User/Admin)
- [x] Navbar Fungsional & Responsif
- [x] Katalog Produk (Home)
- [x] Keranjang Belanja (Cart)
- [x] Admin Dashboard (CRUD Produk)
- [x] Database Terintegrasi (SQLite)
