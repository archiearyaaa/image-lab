# PRD --- IMAGE LAB

## Product Requirements Document

**Produk:** IMAGE LAB\
**Jenis:** Platform web interaktif untuk pembelajaran dan praktik
pengolahan citra digital\
**Frontend:** Next.js, React, TypeScript, Tailwind CSS\
**Backend:** Python Flask, OpenCV, NumPy\
**Status:** Rancangan awal proyek tugas besar

## 1. Ringkasan Produk

IMAGE LAB menggabungkan materi pembelajaran pengolahan citra digital
dengan workspace praktik. Pengguna dapat mempelajari teori, mengunggah
citra, memilih algoritma, mengatur parameter, menjalankan pemrosesan,
membandingkan hasil, melihat metrik yang tersedia, dan mengunduh citra
hasil.

Tiga fokus utama: 1. **Image Segmentation:** memisahkan objek atau area
tertentu dari citra, termasuk operasi morfologi. 2. **Image
Enhancement:** meningkatkan kualitas visual citra. 3. **Image
Compression:** mengurangi ukuran file dengan pilihan format dan
kualitas.

IMAGE LAB dirancang sebagai aplikasi kerja visual, bukan hanya dashboard
statistik.

## 2. Masalah yang Diselesaikan

Pengguna pemula sering kesulitan memahami konsep algoritma,
menghubungkan teori dengan hasil, memilih metode yang sesuai
karakteristik citra, memahami pengaruh parameter, dan membandingkan
hasil pemrosesan. IMAGE LAB menyediakan materi dan praktik langsung
dalam satu platform.

## 3. Tujuan Produk

-   Menjadi media belajar pengolahan citra digital berbasis web.
-   Mengimplementasikan algoritma segmentasi, enhancement, dan
    compression.
-   Memungkinkan pengguna mengunggah citra dan memilih metode secara
    manual.
-   Menampilkan hasil secara visual beserta parameter proses.
-   Menyediakan metrik evaluasi yang relevan jika data referensi
    tersedia.
-   Mendukung analisis dan demonstrasi tugas besar.

## 4. Target Pengguna

-   Mahasiswa yang mempelajari pengolahan citra digital.
-   Dosen atau pengajar yang membutuhkan media demonstrasi.
-   Pengguna pemula yang ingin mencoba metode dasar pengolahan citra.

Kebutuhan utama: materi terstruktur, contoh input-output, upload mudah,
kontrol parameter, preview, metrik yang dapat dipertanggungjawabkan, dan
unduhan hasil.

## 5. Fitur Utama

### 5.1 Home

Identitas produk, penjelasan manfaat, ringkasan tiga modul, akses
Learning Center, dan alur penggunaan.

### 5.2 Learning Center

Materi dibagi menjadi: - **Segmentation:** pengantar segmentasi,
thresholding, Otsu, adaptive thresholding, HSV, GrabCut, morphology,
contour. - **Enhancement:** pengantar enhancement, histogram, CLAHE,
gamma correction, median filter, Gaussian filter, unsharp masking. -
**Compression:** lossy/lossless, JPEG/DCT, PNG/DEFLATE, WebP, quality
factor, compression ratio.

Setiap materi idealnya memuat pengertian, tujuan, cara kerja, rumus bila
relevan, ilustrasi, contoh, kelebihan-keterbatasan, penerapan, tautan ke
workspace, dan kuis opsional.

### 5.3 Image Segmentation

Metode rencana: Otsu Thresholding, Adaptive Thresholding, HSV Color
Segmentation, GrabCut, dan K-Means sebagai tambahan jika waktu
memungkinkan. Operasi morfologi: Erosion, Dilation, Opening, Closing.
Output: binary mask, objek hasil ekstraksi, overlay, kontur bila
tersedia, serta metadata metode dan parameter. Catatan: operasi
morfologi diterapkan pada mask/citra yang sesuai, bukan langsung pada
citra RGB tanpa tahap yang tepat.

### 5.4 Image Enhancement

Metode rencana: CLAHE, Gamma Correction, Median Filter, Gaussian Filter,
dan Unsharp Masking. Output: citra hasil, perbandingan before/after,
histogram bila relevan, dan parameter proses.

### 5.5 Image Compression

Format rencana: JPEG, PNG, WebP. Fitur: pemilihan format, quality
control untuk format yang mendukungnya, perbandingan ukuran aktual,
saving percentage, preview, dan download.

### 5.6 Analysis & Results

Menampilkan metode, parameter, hasil aktual, tabel/grafik, dan metrik
sesuai ketersediaan data referensi.

### 5.7 Processing History (opsional)

Mencatat modul, metode, parameter, waktu, dan metadata hasil. File
gambar perlu batas penyimpanan dan kebijakan penghapusan.

### 5.8 Development Team dan About

Profil tiga anggota (nama, NIM, foto, tanggung jawab setelah
dikonfirmasi), tujuan proyek, dan teknologi.

## 6. MVP

MVP wajib: 1. Next.js dapat dijalankan. 2. Flask API dapat dijalankan
dan diakses. 3. Upload citra dengan validasi format dan ukuran. 4.
Minimal satu metode segmentasi terhubung dengan operasi morfologi. 5.
Minimal satu metode enhancement. 6. Minimal satu metode compression. 7.
Hasil tampil di frontend dan dapat diunduh. 8. Materi dasar untuk ketiga
modul tersedia. 9. Alur utama telah diuji. 10. Dokumentasi penggunaan
dan pengujian tersedia.

Fitur setelah MVP: metode tambahan, perbandingan algoritma, before/after
slider, histogram interaktif, kuis, history, dan laporan hasil otomatis.

## 7. Metrik Evaluasi

**Segmentation:** IoU, Dice, Pixel Accuracy. Hanya dihitung jika
ground-truth mask sejajar dan tersedia.\
**Enhancement:** MSE, PSNR, SSIM. Memerlukan citra referensi yang
sesuai.\
**Compression:** ukuran sebelum/sesudah, saving percentage, compression
ratio, serta PSNR/SSIM untuk evaluasi lossy bila referensi tersedia.

Jangan menampilkan angka metrik palsu. Jika prasyarat tidak tersedia,
tampilkan status tidak tersedia beserta alasannya.

## 8. Batasan Proyek

-   Fokus pada segmentasi, enhancement, dan kompresi.
-   Pengguna memilih algoritma secara manual; tidak ada jaminan satu
    metode terbaik untuk semua citra.
-   Kualitas segmentasi bergantung pada citra dan parameter.
-   GrabCut memerlukan inisialisasi/petunjuk pengguna.
-   Metrik yang memerlukan ground truth atau citra referensi tidak
    selalu tersedia untuk upload bebas.
-   Proyek merupakan prototipe akademik, bukan sistem produksi skala
    besar.
-   Autentikasi, multi-user, cloud storage, dan deployment produksi
    bukan prioritas MVP.
-   Ukuran dan format upload harus dibatasi.

## 9. Kriteria Keberhasilan

-   Tiga modul utama dapat digunakan.
-   Alur Next.js--Flask berjalan pada skenario uji.
-   Hasil sesuai metode dan parameter.
-   Materi selaras dengan algoritma yang benar-benar tersedia.
-   Hasil dapat dipahami melalui preview, penjelasan, dan metrik yang
    valid.
-   Tim mampu menjelaskan teori, implementasi, pengujian, dan
    keterbatasan.

## 10. Hal yang Perlu Dikonfirmasi

Data anggota, batas ukuran/dimensi upload, algoritma final, penggunaan
SQLite untuk history, dataset dan ground truth final, serta target
browser/deployment.
