# Dashboard Produksi Padi Jawa Barat 🌾

Dashboard ini merupakan aplikasi visualisasi data produksi padi di Provinsi Jawa Barat
menggunakan **Node.js**, **Express.js**, **EJS**, dan **D3.js**.

Aplikasi menampilkan **tabel data** dan **6 jenis grafik interaktif** untuk membantu
analisis produksi pertanian berdasarkan wilayah dan tahun.

---

## 📌 Fitur Aplikasi

- Menampilkan **tabel data produksi padi**
- 6 visualisasi data:
  1. Grafik Batang Produksi per Wilayah
  2. Grafik Garis Tren Produksi per Tahun
  3. Grafik Pie Persentase Produksi per Wilayah
  4. Grafik Batang Luas Panen per Wilayah
  5. Scatter Plot Hubungan Luas Panen dan Produksi
  6. Grafik Area Produksi Akumulatif per Tahun
- Data diambil dari **REST API**
- Visualisasi menggunakan **D3.js v7**

---

## 🛠️ Teknologi yang Digunakan

- Node.js
- Express.js
- EJS (Embedded JavaScript)
- D3.js
- HTML & CSS
- JavaScript

---

## 📂 Struktur Folder
db_pertanian/
├── public/
│ └── js/
│ └── chart.js
├── views/
│ └── index.ejs
├── routes/
│ └── api.js
├── app.js
├── package.json
└── README.md

## ▶️ Cara Menjalankan Aplikasi

1. Clone repository:
```bash
git clone https://github.com/username/db_pertanian.git

Masuk ke folder project:
cd db_pertanian

Install dependencies:
npm install

Jalankan server:
node app.js/npm start

Buka browser:
http://localhost:3000

📊 Contoh Data API
[
  {
    "nama_wilayah": "Bandung",
    "tahun": 2020,
    "luas_panen": 12000,
    "produksi_ton": 68000
  }
]

🎯 Tujuan Proyek

Project ini dibuat untuk memenuhi tugas mata kuliah
Grafik dan Visualisasi Data serta melatih kemampuan
dalam pengolahan dan visualisasi data berbasis web.

👤 Author

Nama: (isi nama kamu)
Program Studi: (isi prodi)
Universitas: (isi kampus)

📄 Lisensi

Project ini bersifat akademik dan digunakan untuk keperluan pembelajaran.