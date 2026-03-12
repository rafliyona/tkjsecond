# 🗄️ Kredensial Login - TKJ Second Store

## 📋 Akun yang Tersedia

| No | Email | Password | Nama | Status |
|----|-------|----------|------|--------|
| 1 | `admin@tkjsecond.com` | `admin123` | Admin TKJ | Admin |
| 2 | `budi@gmail.com` | `123456` | Budi Santoso | 2 pesanan |
| 3 | `siti@gmail.com` | `123456` | Siti Nurhaliza | 1 pesanan |
| 4 | `andi@gmail.com` | `123456` | Andi Wijaya | 1 pesanan |
| 5 | `dewi@gmail.com` | `123456` | Dewi Lestari | Baru |

---

## 🚀 Cara Setup Database (Pilih Salah Satu)

### Metode 1: Via Console (Tercepat) ⚡
1. Buka `index.html` di browser
2. Tekan `F12` → buka tab Console
3. Copy-paste kode ini:
```javascript
var s = document.createElement('script');
s.src = 'init-database.js';
document.head.appendChild(s);
```
4. Tekan `Enter`
5. Refresh halaman (`F5`)
6. Klik **Login** → gunakan akun di atas

### Metode 2: Tambah di HTML
Tambahkan di `index.html` sebelum `</body>`:
```html
<script src="init-database.js"></script>
```

---

## 🧪 Testing

**Login pertama kali:**
- Email: `budi@gmail.com`
- Password: `123456`

**Lihat riwayat pesanan:**
1. Login → Klik nama user
2. Pilih "Pesanan Saya"
3. Lihat 2 pesanan existing

**Buat pesanan baru:**
1. Tambah produk ke cart
2. Klik icon 🛒
3. Klik Checkout
4. Isi form → Konfirmasi

---

## 🛠️ Reset Database

```javascript
// Paste di Console
localStorage.clear();
location.reload();
```

---

## ⚠️ Catatan Penting

**Database ini untuk DEMO saja!**
- Menggunakan localStorage
- Password tidak encrypted
- Tidak untuk production

---

**TKJ Second Store** © 2026
