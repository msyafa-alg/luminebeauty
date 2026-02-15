# ✨ Lumine Beauty

![React](https://img.shields.io/badge/React-Modern-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-Fast-purple?logo=vite)
![Tailwind](https://img.shields.io/badge/TailwindCSS-Styling-38B2AC?logo=tailwindcss)
![Status](https://img.shields.io/badge/status-active-success)
![License](https://img.shields.io/badge/license-MIT-green)

**Lumine Beauty** adalah web katalog produk kosmetik modern berbasis React yang menampilkan berbagai produk makeup dari brand terkenal menggunakan **Makeup API**.

Website ini dirancang dengan tampilan **clean, elegan, dan profesional** menyerupai katalog brand kosmetik premium.

---

## 🌐 Live Demo

👉 https://luminebeauty-project.vercel.app

---

## 🖼 Preview

Tambahkan screenshot di folder `/preview`

```
/preview/home.png
/preview/catalog.png
```

![Preview](preview/home.png)

---

## 🎯 Project Goals

Project ini dibuat untuk:

✔ Mengintegrasikan REST API ke React
✔ Membangun UI katalog produk profesional
✔ Menerapkan arsitektur scalable React app
✔ Meningkatkan UX pada web katalog produk

---

## 🎨 Design Philosophy

* Clean & minimal layout
* Elegant luxury aesthetic
* Soft shadows & smooth transitions
* Mobile-first responsive
* Dark mode support

**No bright pink. No noisy gradients.**

---

## 🚀 Features

### 🏠 Homepage

* Modern hero section
* Featured products
* Trending brands
* Category showcase

### 🛍 Product Catalog

* Fetch data dari Makeup API
* Filter produk:

  * Brand
  * Product type
  * Price range
  * Rating
  * Tags (vegan, organic, cruelty free)
* Search produk
* Sorting produk
* Infinite scroll / pagination

### 📦 Product Detail

* Product image & description
* Price & rating
* Brand & category
* Tags badge
* Related products

### 🏷 Brand Page

* List semua brand
* Produk berdasarkan brand

### ❤️ Favorites

* Wishlist menggunakan localStorage

### ⚙️ UX Enhancements

* Skeleton loading
* Empty & error state UI
* Smooth hover animations
* Dark mode toggle

---

## 🧰 Tech Stack

**Frontend**

* React + Vite
* React Router DOM
* Context API
* TailwindCSS
* Custom Hooks

**API**

* Makeup API
  http://makeup-api.herokuapp.com/

---

## 📡 API Usage

### Base Endpoint

```
http://makeup-api.herokuapp.com/api/v1/products.json
```

### Example Requests

Get Maybelline products:

```
/products.json?brand=maybelline
```

Lipsticks by Covergirl:

```
/products.json?brand=covergirl&product_type=lipstick
```

Filter by price:

```
/products.json?price_less_than=20
```

Filter vegan products:

```
/products.json?product_tags=vegan
```

---

## 📁 Project Structure

```
lumine-beauty/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── context/
│   ├── hooks/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
```

---

## ⚙️ Installation

Clone repository:

```
git clone https://github.com/username/lumine-beauty.git
```

Masuk folder project:

```
cd lumine-beauty
```

Install dependencies:

```
npm install
```

Jalankan project:

```
npm run dev
```

---

## 🌙 Dark Mode

Website mendukung dark mode untuk kenyamanan pengguna.

---

## 🤝 Contributing

Pull requests terbuka untuk perbaikan & pengembangan fitur.

---

## 📄 License

MIT License © 2026

---

## 👨‍💻 Author

**Syafa Firdaus**

Jika project ini membantu, jangan lupa ⭐ repo ini.
