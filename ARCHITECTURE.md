# ARCHITECTURE --- IMAGE LAB

## Technical Architecture

**Arsitektur:** Frontend-backend terpisah (client-server)

## 1. Gambaran Sistem

Frontend Next.js menangani UI, navigasi, input, preview, dan
visualisasi. Backend Flask menangani validasi lanjutan, algoritma,
evaluasi, serta penyediaan hasil.

``` text
Browser
  |
  v
Next.js (TypeScript)
  | HTTP REST API
  v
Python Flask
  +-- Segmentation
  +-- Enhancement
  +-- Compression
  +-- Evaluation
  |
  v
Image result + metadata + metrics
  |
  v
Next.js preview / analysis / download
```

## 2. Teknologi

**Frontend:** Next.js App Router, React, TypeScript, Tailwind CSS,
lucide-react, Recharts, Axios atau Fetch API.\
**Backend:** Python, Flask, Flask-CORS, OpenCV, NumPy, Pillow.
scikit-image dapat dipertimbangkan untuk kebutuhan SSIM.\
**Storage:** `uploads/` dan `outputs/` untuk file sementara; SQLite
opsional untuk metadata history.\
**Tools:** Node.js, npm, Python `venv`, Git/GitHub, Laragon Terminal
pada Windows.

## 3. Struktur Folder

``` text
image-lab/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx
│   │   │   ├── learning/
│   │   │   ├── segmentation/
│   │   │   ├── enhancement/
│   │   │   ├── compression/
│   │   │   ├── analysis/
│   │   │   ├── history/
│   │   │   ├── team/
│   │   │   └── about/
│   │   ├── components/{layout,ui,upload,preview,processing}/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── lib/
│   │   └── types/
│   ├── package.json
│   └── .env.local.example
├── backend/
│   ├── app/
│   │   ├── routes/{health,segmentation,enhancement,compression,analysis}.py
│   │   ├── algorithms/
│   │   │   ├── segmentation/
│   │   │   ├── enhancement/
│   │   │   └── compression/
│   │   ├── evaluation/
│   │   ├── services/
│   │   ├── utils/
│   │   └── config.py
│   ├── tests/
│   ├── uploads/
│   ├── outputs/
│   ├── main.py
│   └── requirements.txt
├── dataset/{images,ground_truth}/
├── documentation/
├── .gitignore
└── README.md
```

Jika Next.js sudah dibuat langsung pada root `image-lab/`, struktur
dapat disesuaikan; jangan memindahkan proyek yang sudah berjalan tanpa
kebutuhan.

## 4. Frontend

-   `app/`: route dan komposisi halaman.
-   `components/`: komponen UI reusable.
-   `services/`: komunikasi ke Flask.
-   `hooks/`: custom hooks.
-   `lib/`: helper dan konfigurasi.
-   `types/`: tipe request/response.

Route utama: `/`, `/learning`, `/learning/segmentation`,
`/learning/enhancement`, `/learning/compression`, `/segmentation`,
`/enhancement`, `/compression`, `/analysis`, `/history`, `/team`,
`/about`.

Workspace memakai pola upload → pilih metode → atur parameter → proses →
preview → metadata/metrik → download.

## 5. Backend

Gunakan pola **route → service → algorithm**: - Routes menerima request
dan membentuk response. - Services mengatur alur pemrosesan. -
Algorithms berisi fungsi algoritma terpisah. - Evaluation menghitung
metrik. - Utils menangani load, validasi, konversi, penyimpanan, dan
nama file. - Config mengatur batas upload, folder, CORS, dan
environment.

Algoritma harus dapat diuji tanpa menjalankan Flask.

## 6. Rancangan Endpoint API

  Method   Endpoint                       Fungsi
  -------- ------------------------------ --------------------------------
  GET      `/api/health`                  Status backend
  POST     `/api/segmentation/process`    Proses segmentasi
  POST     `/api/segmentation/evaluate`   Evaluasi segmentasi
  POST     `/api/enhancement/process`     Proses enhancement
  POST     `/api/enhancement/evaluate`    Evaluasi enhancement
  POST     `/api/compression/process`     Proses kompresi
  POST     `/api/compression/evaluate`    Evaluasi kompresi
  GET      `/api/history`                 Riwayat jika diimplementasikan

Upload menggunakan `multipart/form-data`. Parameter harus divalidasi
backend.

Contoh parameter segmentasi: `algorithm`, `morphology`, `kernel_size`,
`iterations`, serta parameter spesifik seperti HSV range, adaptive block
size, atau ROI GrabCut.

Response konsisten: `success`, `message`, `result_url` atau identifier,
`metadata`, dan `metrics` (boleh `null`). Jangan mengisi metrik dengan
angka rekaan.

## 7. Hubungan Antarfitur

-   Learning Center menjelaskan teori dan mengarahkan pengguna ke
    workspace.
-   Workspace memanggil API backend.
-   Analysis menampilkan metadata dan metrik aktual.
-   History (opsional) menyimpan metadata proses dan identifier hasil.
-   Team/About merupakan halaman informasi.

## 8. SQLite (Opsional)

SQLite hanya diperlukan jika history harus bertahan setelah
browser/server ditutup. Jangan menyimpan gambar besar sebagai blob
secara default.

Tabel `processing_history`: \| Kolom \| Tipe \| Keterangan \|
\|---\|---\|---\| \| id \| INTEGER PRIMARY KEY \| ID proses \| \| module
\| TEXT \| segmentation/enhancement/compression \| \| algorithm \| TEXT
\| Metode \| \| input_filename \| TEXT \| Nama file aman \| \|
output_filename \| TEXT \| Nama file hasil \| \| parameters_json \| TEXT
\| Parameter \| \| metrics_json \| TEXT \| Metrik tersedia \| \|
input_size \| INTEGER \| Byte input \| \| output_size \| INTEGER \| Byte
output \| \| created_at \| TEXT \| Waktu ISO 8601 \|

Gunakan parameterized queries. Simpan metadata/path relatif atau
identifier, bukan file besar. Terapkan retensi dan penghapusan file.

## 9. Alur Pemrosesan

1.  Frontend memvalidasi tipe dan ukuran awal.
2.  Frontend mengirim file.
3.  Backend memvalidasi format, ukuran, dimensi, dan kemampuan decode.
4.  Backend menjalankan algoritma.
5.  Backend menyimpan atau mengirim hasil dengan nama aman.
6.  Backend mengembalikan metadata dan hasil.
7.  Frontend menampilkan preview, metrik tersedia, dan download.

## 10. Keamanan

-   Batasi format, ukuran file, dimensi, dan jumlah piksel.
-   Jangan percaya nama file pengguna; gunakan nama acak.
-   Cegah path traversal.
-   Jangan mengeksekusi file upload.
-   Validasi parameter di backend.
-   Batasi CORS pada origin frontend yang diperlukan.
-   Jangan commit secret.
-   Bersihkan file sementara.
-   Jangan mengembalikan path absolut atau stack trace.
-   Tangani error dengan response aman.

## 11. Environment

Contoh `frontend/.env.local`:

``` env
NEXT_PUBLIC_API_BASE_URL=http://127.0.0.1:5000/api
```

Konfigurasi backend menggunakan environment variable. Jangan commit file
`.env` berisi secret.

## 12. Testing

Unit test algoritma dan metrik, API test input valid/invalid,
integration test Next.js--Flask, serta pengujian format, ukuran,
channel, dan dimensi gambar.
