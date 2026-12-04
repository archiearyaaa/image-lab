# WORKFLOW --- IMAGE LAB

## Development Workflow

## 1. Prinsip

-   Kerjakan fitur bertahap dan terukur.
-   Prioritaskan MVP dan persyaratan tugas.
-   Satu perubahan memiliki tujuan jelas.
-   Jaga kontrak API frontend-backend.
-   Uji setiap modul sebelum integrasi.
-   Dokumentasikan eksperimen dari data aktual.
-   Jangan menambah fitur tambahan sebelum fitur wajib stabil.

## 2. Alur Kerja Fitur

1.  **Understand:** baca PRD, Architecture, TODO, dan kode terkait.
2.  **Plan:** tentukan file, endpoint, komponen, dan test.
3.  **Confirm:** minta izin untuk perubahan berisiko/di luar lingkup.
4.  **Implement:** buat perubahan sekecil mungkin.
5.  **Test:** jalankan unit, API, atau UI test relevan.
6.  **Review:** periksa keamanan, konsistensi, dan regresi.
7.  **Document:** perbarui dokumen dan TODO.
8.  **Report:** laporkan perubahan dan verifikasi.

## 3. AI Boleh Bekerja Sendiri

AI boleh tanpa persetujuan untuk: - menjelaskan kode; - memperbaiki
typo/format lokal; - membuat komponen kecil sesuai desain yang
disepakati; - menambah unit test untuk perilaku yang jelas; -
memperbaiki bug terisolasi tanpa mengubah kontrak; - menulis dokumentasi
dari implementasi terverifikasi; - menjalankan pemeriksaan yang tidak
destruktif.

AI tetap harus melaporkan perubahan dan hasil test.

## 4. AI Harus Meminta Izin

Minta persetujuan sebelum: - menghapus file, folder, data, atau
history; - mengubah skema/reset database; - mengganti framework,
arsitektur, atau library inti; - mengubah endpoint/kontrak API yang
berdampak pada modul lain; - memasang dependency besar/tidak
diperlukan; - mengubah deployment, domain, secret, atau kredensial; -
menjalankan perintah destruktif; - mengubah banyak file di luar
lingkup; - mengubah identitas visual/keputusan produk yang sudah
disepakati; - memakai layanan eksternal berbayar atau mengirim data
proyek ke pihak luar.

Jika ambiguitas dapat mengubah hasil secara material, tanyakan dahulu.

## 5. Git Workflow

Branch yang disarankan: - `main`: versi stabil. - `develop`:
integrasi. - `feature/segmentation` - `feature/enhancement` -
`feature/compression` - `feature/learning-center` - `fix/<nama-bug>`

Jangan bekerja langsung di `main`. Gunakan commit yang deskriptif.
Jangan commit `.env`, secret, upload pengguna, output sementara, atau
dataset yang tidak boleh didistribusikan. Periksa konflik sebelum merge;
jangan asal menimpa perubahan.

## 6. Frontend Workflow

1.  Tentukan route dan kebutuhan UI.
2.  Periksa komponen reusable.
3.  Definisikan tipe props dan API.
4.  Implementasikan loading/empty/success/error.
5.  Hubungkan service API.
6.  Uji desktop dan layar kecil.
7.  Periksa aksesibilitas dasar.

## 7. Backend Workflow

1.  Definisikan kontrak request/response.
2.  Validasi file dan parameter.
3.  Implementasikan algoritma sebagai fungsi terpisah.
4.  Uji fungsi dengan sampel citra.
5.  Buat route Flask.
6.  Uji status HTTP dan error.
7.  Pastikan file sementara dan resource dibersihkan.

## 8. Integrasi

-   Sepakati endpoint dan response sebelum pengerjaan paralel.
-   Simpan URL API pada environment variable.
-   Dokumentasikan contoh request/response.
-   Uji backend mandiri sebelum integrasi.
-   Setelah terhubung, pastikan file hasil benar-benar dapat dibuka,
    bukan hanya status HTTP 200.

## 9. Definition of Done

Fitur selesai jika perilaku sesuai PRD, UI/API terhubung, input
tervalidasi, error ditangani, test relevan lulus, hasil dapat
diverifikasi, dokumentasi diperbarui, dan tidak merusak fitur lain.

Untuk fitur algoritma: metode/parameter dicatat, hasil diuji pada
sampel, metrik hanya dihitung jika prasyarat tersedia, dan keterbatasan
ditulis.

## 10. Review / Pull Request

Deskripsi perubahan mencakup tujuan, ringkasan implementasi,
screenshot/hasil jika relevan, daftar test, dampak API/database, risiko,
dan pekerjaan lanjutan.

## 11. Milestone

1.  Setup dan desain dasar.
2.  Backend API dan algoritma inti.
3.  Learning Center dan tiga workspace.
4.  Integrasi frontend-backend.
5.  Dataset, evaluasi, dan testing.
6.  Dokumentasi, laporan, PPT, video.
7.  Final QA dan demonstrasi.

## 12. Koordinasi Tim

-   Anggota 1: Segmentation dan Morphology.
-   Anggota 2: Enhancement.
-   Anggota 3: Compression.
-   Bersama: integrasi API, UI/UX, testing, dataset, dokumentasi, PPT,
    video. Setiap anggota perlu memahami alur umum aplikasi dan mampu
    menjelaskan modulnya.
