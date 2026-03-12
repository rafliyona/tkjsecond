# 🔧 TKJ Second Store

E-commerce marketplace untuk peralatan TKJ bekas berkualitas dengan sistem login, cart, dan checkout lengkap.

---

## ⚡ Quick Start

**Setup database dan login:**

```javascript
// 1. Buka index.html, tekan F12
// 2. Paste di console:
var s = document.createElement('script');
s.src = 'init-database.js';
document.head.appendChild(s);
// 3. Refresh (F5)
// 4. Login: budi@gmail.com / 123456
```

---

## ✨ Fitur

- 🔐 **Auth**: Login, Register, Profile, Logout
- 🛒 **Shop**: 12 produk, Cart, Checkout
- 💳 **Payment**: Transfer, E-Wallet, COD
- 📦 **Orders**: History & tracking
- 🎨 **UI**: Dark theme, responsive, smooth animations

---

## 🔑 Login Credentials

| Email | Password | Nama | Orders |
|-------|----------|------|--------|
| `admin@tkjsecond.com` | `admin123` | Admin | - |
| `budi@gmail.com` | `123456` | Budi | 2 |
| `siti@gmail.com` | `123456` | Siti | 1 |
| `andi@gmail.com` | `123456` | Andi | 1 |
| `dewi@gmail.com` | `123456` | Dewi | 0 |

📄 Detail: [DATABASE_LOGIN.md](DATABASE_LOGIN.md)

---

## 📁 Files

```
├── index.html          # Main page
├── style.css           # Styling
├── script.js           # Logic
├── init-database.js    # DB setup
└── DATABASE_LOGIN.md   # Credentials
```

---

## 🎯 Usage

**Login** → **Browse Products** → **Add to Cart** → **Checkout** → **View Orders**

### Login
1. Klik "Login" di navbar
2. Masukkan email & password
3. Atau klik "Daftar" untuk register

### Shop
1. Browse produk (12 tersedia)
2. Klik "Tambah" untuk add to cart
3. Klik icon 🛒 untuk checkout
4. Isi form lengkap → Konfirmasi

### Orders
1. Klik nama user → "Pesanan Saya"
2. Lihat semua riwayat pesanan

---

## 📦 Products

**Router & Switch** (4) | **Laptop** (3) | **PC** (2) | **Aksesori** (3)

---

## 🛠️ Tech Stack

- HTML5 + CSS3 + Vanilla JavaScript
- LocalStorage for data
- No frameworks/dependencies

---

## 🐛 Troubleshooting

**Reset database:**
```javascript
localStorage.clear();
location.reload();
```

**Login gagal?** Check email/password case-sensitive

**Pesanan tidak muncul?** Pastikan sudah login dengan user yang benar

---

## ⚠️ Security

⚠️ **DEMO ONLY!** LocalStorage + plaintext password

Untuk production: MySQL + bcrypt + JWT + HTTPS

---

## 📞 Support

📧 info@tkjsecond.com  
📱 +62 812-3456-7890  
📍 Jl. Teknik Komputer No. 123, Jakarta

---

**Kelas 11 TJKT** | Bu Dwi Retno | 2026
