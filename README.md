# Simple Recipe Backend API (Backend CRUD Resep Sederhana)

Sebuah project backend sederhana berbasis Node.js dan Express untuk mengelola resep makanan (CRUD - Create, Read, Update, Delete) menggunakan penyimpanan dalam memori (*in-memory storage*).

## Daftar Isi
- [Fitur Utama](#fitur-utama)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Persyaratan Sistem](#persyaratan-sistem)
- [Instalasi dan Cara Menjalankan](#instalasi-dan-cara-menjalankan)
- [Dokumentasi API](#dokumentasi-api)
  - [1. Mendapatkan Semua Resep](#1-mendapatkan-semua-resep)
  - [2. Mendapatkan Resep Berdasarkan ID](#2-mendapatkan-resep-berdasarkan-id)
  - [3. Membuat Resep Baru](#3-membuat-resep-baru)
  - [4. Memperbarui Resep Berdasarkan ID](#4-memperbarui-resep-berdasarkan-id)
  - [5. Menghapus Resep Berdasarkan ID](#5-menghapus-resep-berdasarkan-id)
- [Skema Model Resep](#skema-model-resep)

---

## Fitur Utama
- Mendapatkan seluruh daftar resep.
- Mencari resep tertentu berdasarkan ID.
- Menambahkan resep baru dengan validasi data masukan.
- Memperbarui data resep secara parsial maupun keseluruhan.
- Menghapus resep berdasarkan ID.
- Kategori resep otomatis berstatus "Uncategorized" jika tidak ditentukan.

## Teknologi yang Digunakan
- **Node.js**: Runtime JavaScript untuk menjalankan aplikasi di sisi server.
- **Express.js**: Framework web minimalis untuk Node.js.

## Persyaratan Sistem
- Node.js (versi 14 atau lebih baru direkomendasikan)
- npm (Node Package Manager)

## Instalasi dan Cara Menjalankan

1. **Clone repository ini** (atau salin ke direktori lokal Anda).
2. **Instal dependensi** menggunakan perintah:
   ```bash
   npm install
   ```
3. **Jalankan server** dengan menjalankan perintah:
   ```bash
   node index.js
   ```
   Server akan berjalan secara lokal di: `http://localhost:3000`

---

## Dokumentasi API

Setiap request dan response menggunakan format **JSON**.

### 1. Mendapatkan Semua Resep
Mengambil semua daftar resep yang tersimpan dalam sistem.

* **URL:** `/recipes`
* **Method:** `GET`
* **Headers:** *Tidak memerlukan headers khusus*
* **Request Body:** *None*

#### Response Sukses (200 OK)
* **Status Code:** `200 OK`
* **Body:**
  ```json
  [
    {
      "id": 1,
      "name": "Nasi Goreng Spesial",
      "ingredients": [
        "Nasi dingin 1 piring",
        "Telur 1 butir",
        "Kecap manis 2 sdm",
        "Bawang merah 3 siung",
        "Bawang putih 2 siung"
      ],
      "instructions": "Tumis bawang merah dan putih, masukkan telur lalu orak-arik. Masukkan nasi dan kecap manis, aduk hingga rata.",
      "category": "Makanan Utama",
      "createdAt": "2026-06-07T14:15:00.000Z"
    }
  ]
  ```

---

### 2. Mendapatkan Resep Berdasarkan ID
Mengambil detail dari satu resep tertentu menggunakan ID unik.

* **URL:** `/recipes/:id`
* **Method:** `GET`
* **Path Parameters:**
  - `id` (integer) - ID unik dari resep yang ingin dicari (contoh: `/recipes/1`).
* **Request Body:** *None*

#### Response Sukses (200 OK)
* **Status Code:** `200 OK`
* **Body:**
  ```json
  {
    "id": 1,
    "name": "Nasi Goreng Spesial",
    "ingredients": [
      "Nasi dingin 1 piring",
      "Telur 1 butir",
      "Kecap manis 2 sdm",
      "Bawang merah 3 siung",
      "Bawang putih 2 siung"
    ],
    "instructions": "Tumis bawang merah dan putih, masukkan telur lalu orak-arik. Masukkan nasi dan kecap manis, aduk hingga rata.",
    "category": "Makanan Utama",
    "createdAt": "2026-06-07T14:15:00.000Z"
  }
  ```

#### Response Error (404 Not Found)
Terjadi jika ID resep yang dicari tidak ditemukan di dalam sistem.
* **Status Code:** `404 Not Found`
* **Body:**
  ```json
  {
    "message": "Recipe not found"
  }
  ```

---

### 3. Membuat Resep Baru
Menambahkan resep baru ke dalam penyimpanan.

* **URL:** `/recipes`
* **Method:** `POST`
* **Headers:**
  - `Content-Type: application/json`
* **Request Body:**
  - `name` (string, wajib) - Nama resep.
  - `ingredients` (array of strings, wajib) - Daftar bahan-bahan.
  - `instructions` (string, wajib) - Langkah-langkah pembuatan.
  - `category` (string, opsional) - Kategori resep (Default jika kosong: `"Uncategorized"`).

  *Contoh Request Body:*
  ```json
  {
    "name": "Sop Ayam Klasik",
    "ingredients": [
      "Ayam potong 500g",
      "Wortel 2 buah",
      "Kentang 1 buah",
      "Daun bawang secukupnya"
    ],
    "instructions": "Rebus ayam hingga empuk. Masukkan kentang dan wortel. Tambahkan bumbu halus, masak hingga matang lalu taburi daun bawang.",
    "category": "Sup"
  }
  ```

#### Response Sukses (201 Created)
* **Status Code:** `201 Created`
* **Body:**
  ```json
  {
    "id": 2,
    "name": "Sop Ayam Klasik",
    "ingredients": [
      "Ayam potong 500g",
      "Wortel 2 buah",
      "Kentang 1 buah",
      "Daun bawang secukupnya"
    ],
    "instructions": "Rebus ayam hingga empuk. Masukkan kentang dan wortel. Tambahkan bumbu halus, masak hingga matang lalu taburi daun bawang.",
    "category": "Sup",
    "createdAt": "2026-06-07T14:16:30.123Z"
  }
  ```

#### Response Error (400 Bad Request)
Terjadi jika salah satu atau semua field wajib (`name`, `ingredients`, `instructions`) tidak disertakan dalam request body.
* **Status Code:** `400 Bad Request`
* **Body:**
  ```json
  {
    "message": "name, ingredients, and instructions are required"
  }
  ```

---

### 4. Memperbarui Resep Berdasarkan ID
Memperbarui data resep yang sudah ada secara parsial maupun keseluruhan.

* **URL:** `/recipes/:id`
* **Method:** `PUT`
* **Path Parameters:**
  - `id` (integer) - ID unik dari resep yang ingin diperbarui.
* **Headers:**
  - `Content-Type: application/json`
* **Request Body:**
  *Semua field bersifat opsional. Hanya field yang dikirimkan yang akan diperbarui.*
  - `name` (string, opsional)
  - `ingredients` (array of strings, opsional)
  - `instructions` (string, opsional)
  - `category` (string, opsional)

  *Contoh Request Body (Hanya ingin memperbarui kategori):*
  ```json
  {
    "category": "Makanan Pembuka"
  }
  ```

#### Response Sukses (200 OK)
* **Status Code:** `200 OK`
* **Body:**
  ```json
  {
    "id": 1,
    "name": "Nasi Goreng Spesial",
    "ingredients": [
      "Nasi dingin 1 piring",
      "Telur 1 butir",
      "Kecap manis 2 sdm",
      "Bawang merah 3 siung",
      "Bawang putih 2 siung"
    ],
    "instructions": "Tumis bawang merah dan putih, masukkan telur lalu orak-arik. Masukkan nasi dan kecap manis, aduk hingga rata.",
    "category": "Makanan Pembuka",
    "createdAt": "2026-06-07T14:15:00.000Z",
    "updatedAt": "2026-06-07T14:18:45.456Z"
  }
  ```

#### Response Error (404 Not Found)
Terjadi jika ID resep yang ingin diperbarui tidak ditemukan.
* **Status Code:** `404 Not Found`
* **Body:**
  ```json
  {
    "message": "Recipe not found"
  }
  ```

---

### 5. Menghapus Resep Berdasarkan ID
Menghapus resep tertentu dari sistem.

* **URL:** `/recipes/:id`
* **Method:** `DELETE`
* **Path Parameters:**
  - `id` (integer) - ID unik dari resep yang ingin dihapus.
* **Request Body:** *None*

#### Response Sukses (200 OK)
* **Status Code:** `200 OK`
* **Body:**
  ```json
  {
    "message": "Recipe deleted",
    "recipe": {
      "id": 1,
      "name": "Nasi Goreng Spesial",
      "ingredients": [
        "Nasi dingin 1 piring",
        "Telur 1 butir",
        "Kecap manis 2 sdm",
        "Bawang merah 3 siung",
        "Bawang putih 2 siung"
      ],
      "instructions": "Tumis bawang merah dan putih, masukkan telur lalu orak-arik. Masukkan nasi dan kecap manis, aduk hingga rata.",
      "category": "Makanan Pembuka",
      "createdAt": "2026-06-07T14:15:00.000Z",
      "updatedAt": "2026-06-07T14:18:45.456Z"
    }
  }
  ```

#### Response Error (404 Not Found)
Terjadi jika ID resep yang ingin dihapus tidak ditemukan.
* **Status Code:** `404 Not Found`
* **Body:**
  ```json
  {
    "message": "Recipe not found"
  }
  ```

---

## Skema Model Resep

Berikut adalah struktur objek data Resep di dalam aplikasi:

| Field | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | Integer | ID unik otomatis bertambah (*auto-increment*) |
| `name` | String | Nama resep makanan (wajib saat POST) |
| `ingredients` | Array of Strings | Daftar bahan-bahan masukan (wajib saat POST) |
| `instructions` | String | Petunjuk/langkah cara memasak (wajib saat POST) |
| `category` | String | Kategori hidangan (Sup, Makanan Utama, dsb. Default: "Uncategorized") |
| `createdAt` | String (ISO 8601) | Waktu resep pertama kali dibuat |
| `updatedAt` | String (ISO 8601) | Waktu resep diperbarui (hanya ada setelah PUT diakses) |
