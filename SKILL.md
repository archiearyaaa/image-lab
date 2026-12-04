# SKILL LIBRARY --- IMAGE LAB

## Reusable Prompt Library

Ganti teks dalam `[ ... ]` sebelum menggunakan prompt.

## 1. Feature Implementation

``` text
Bertindak sebagai senior full-stack developer untuk IMAGE LAB.
Baca PRD.md, ARCHITECTURE.md, AGENTS.md, WORKFLOW.md, dan kode terkait.
Implementasikan [NAMA FITUR].
Gunakan Next.js + TypeScript untuk frontend dan Flask + OpenCV untuk backend.
Pertahankan kontrak API. Pisahkan UI, service, route, dan algoritma.
Tambahkan validasi, loading/error state, serta test.
Sebelum coding, berikan rencana singkat. Setelah coding, laporkan file berubah dan hasil test.
```

## 2. Testing

``` text
Bertindak sebagai software test engineer IMAGE LAB.
Uji [NAMA FITUR] untuk input valid, kosong, format tidak didukung, file rusak,
ukuran/dimensi di luar batas, parameter invalid, error backend, dan integrasi jika relevan.
Jalankan test yang tersedia. Jangan mengklaim test lulus jika belum dijalankan.
Laporkan kasus, hasil aktual, bug, dan rekomendasi.
```

## 3. Debugging

``` text
Bantu debug IMAGE LAB.
Gejala: [DESKRIPSI]
Error/log: [TEMPEL ERROR]
Langkah reproduksi: [LANGKAH]
Periksa root cause dari kode dan konfigurasi. Hindari rewrite besar.
Usulkan perbaikan minimal, implementasikan setelah rencana jelas, lalu jalankan test regresi.
Jangan menyembunyikan error dengan fallback yang membuat proses tampak berhasil.
```

## 4. Refactoring

``` text
Refactor terbatas pada [FILE/MODUL] dengan tujuan [TUJUAN].
Pertahankan perilaku dan kontrak API.
Cari duplikasi, kompleksitas berlebihan, nama tidak jelas, fungsi terlalu besar,
dan tanggung jawab yang tercampur.
Jangan menambah dependency tanpa kebutuhan. Jalankan test sebelum/sesudah.
Jelaskan risiko dan perubahan perilaku.
```

## 5. Security Review

``` text
Lakukan security review IMAGE LAB pada upload citra, validasi ekstensi/MIME/decoder,
ukuran dan dimensi, path traversal, penyimpanan file, endpoint, CORS, parameter,
error response, dan environment secret.
Temukan risiko berdasarkan kode aktual. Kelompokkan tingkat risiko dan rekomendasikan mitigasi.
Jangan mengubah sistem sebelum menjelaskan perubahan berisiko.
```

## 6. Algorithm Review --- Segmentation

``` text
Tinjau algoritma [NAMA ALGORITMA].
Periksa ruang warna, parameter, tipe data, dimensi, pembentukan mask,
urutan morphology, output, dan input invalid.
Jelaskan kondisi penggunaan dan keterbatasan.
Pastikan IoU/Dice/Pixel Accuracy menggunakan ground truth yang sejajar.
Jangan membuat angka eksperimen yang belum dihitung.
```

## 7. Algorithm Review --- Enhancement

``` text
Tinjau metode enhancement [NAMA METODE].
Periksa ruang warna, channel, rentang parameter, clipping, tipe data,
artefak, dimensi output, dan perbandingan before/after.
Pastikan MSE/PSNR/SSIM memakai citra referensi yang sesuai.
Jelaskan hasil berdasarkan eksperimen aktual.
```

## 8. Algorithm Review --- Compression

``` text
Tinjau implementasi kompresi [FORMAT].
Periksa format output, quality parameter, ukuran aktual, validitas file,
mode lossy/lossless, transparansi, dan kualitas visual.
Pastikan compression ratio dan saving percentage dihitung dari ukuran aktual.
Jangan menyatakan satu format selalu terbaik.
```

## 9. Performance Optimization

``` text
Analisis performa [MODUL/ENDPOINT].
Periksa waktu proses, memori, ukuran upload/output, operasi berulang,
konversi citra, dan bottleneck frontend/API.
Usulkan optimasi berdasarkan bukti. Pertahankan hasil dan akurasi algoritma.
Bandingkan sebelum/sesudah jika memungkinkan.
```

## 10. Documentation Update

``` text
Perbarui [PRD.md / ARCHITECTURE.md / TODO.md / README.md] berdasarkan implementasi aktual.
Periksa kode dan test. Jangan menandai fitur selesai jika belum diverifikasi.
Pastikan endpoint, parameter, dependency, cara menjalankan, dan batasan akurat.
```

## 11. Pull Request Review

``` text
Review [DIFF/FILE/DESKRIPSI].
Periksa kesesuaian PRD, arsitektur, bug/regresi, keamanan upload/API,
kebenaran algoritma, tipe TypeScript, struktur Python, test, dan dokumentasi.
Prioritaskan temuan berdampak tinggi. Sertakan file/baris jika tersedia.
```

## 12. Handover Anggota Tim

``` text
Buat handover modul [SEGMENTATION/ENHANCEMENT/COMPRESSION].
Sertakan tujuan, file penting, algoritma/parameter, endpoint, cara menjalankan,
cara menguji, dataset, hasil terverifikasi, bug, keterbatasan, dan pekerjaan berikutnya.
Buat cukup jelas agar anggota lain dapat melanjutkan.
```
