# TODO --- IMAGE LAB

## Task Management

**Status awal:** seluruh tugas belum diverifikasi. Ubah status hanya
setelah pekerjaan benar-benar selesai dan diuji.\
**Tanggal target proyek:** 7 Januari 2027 (rencana yang telah dibahas).

Status: `[ ]` Belum dikerjakan · `[/]` Sedang dikerjakan · `[x]` Selesai
dan diverifikasi · `[!]` Terhambat.\
Prioritas: **P0** wajib MVP · **P1** penting · **P2** tambahan.

## 1. Setup dan Fondasi

  -----------------------------------------------------------------------------
  ID            Tugas                   Prioritas Status        Kriteria
                                                                selesai
  ------------- --------------- ----------------- ------------- ---------------
  SET-01        Buat Next.js +                 P0 \[ \]         `npm run dev`
                TypeScript                                      berjalan

  SET-02        Konfigurasi                    P0 \[x\]         Utility CSS
                Tailwind CSS                                    aktif

  SET-03        Pasang                         P1 \[x\]         Package dapat
                lucide-react,                                   di-import
                recharts, axios                                 

  SET-04        Buat Python                    P0 \[ \]         Python berjalan
                virtual                                         dari venv
                environment                                     

  SET-05        Pasang Flask,                  P0 \[ \]         Import berhasil
                OpenCV, NumPy,                                  
                Pillow                                          

  SET-06        Buat endpoint                  P0 \[ \]         GET health
                health check                                    sukses

  SET-07        Setup Git dan                  P0 \[x\]         Secret dan file
                .gitignore                                      sementara tidak
                                                                ter-commit
  -----------------------------------------------------------------------------

## 2. UI/UX

  ----------------------------------------------------------------------------
  ID            Tugas                 Prioritas Status        Kriteria selesai
  ------------- ------------- ----------------- ------------- ----------------
  UI-01         Tetapkan                     P0 \[/\]         Warna, font,
                design system                                 spacing
                IMAGE LAB                                     terdokumentasi

  UI-02         Navbar dan                   P0 \[x\]         Navigasi
                layout                                        desktop/mobile
                responsif                                     berfungsi

  UI-03         Home                         P0 \[x\]         Identitas dan
                                                              akses modul
                                                              tersedia

  UI-04         About                        P1 \[x\]         Tujuan dan
                                                              teknologi
                                                              dijelaskan

  UI-05         Development                  P1 \[x\]         Data anggota
                Team                                          telah
                                                              dikonfirmasi

  UI-06         Komponen                     P0 \[x\]         Dipakai di tiga
                upload dan                                    workspace
                preview                                       
                reusable                                      

  UI-07         Loading,                     P0 \[x\]         Semua kondisi
                empty,                                        ditangani
                success,                                      
                error state                                   
  ----------------------------------------------------------------------------

## 3. Learning Center

  -----------------------------------------------------------------------------
  ID            Tugas                  Prioritas Status        Kriteria selesai
  ------------- -------------- ----------------- ------------- ----------------
  EDU-01        Landing                       P0 \[x\]         Tiga kategori
                Learning                                       tersedia
                Center                                         

  EDU-02        Materi dasar                  P0 \[x\]         Konsep dan
                segmentation                                   contoh benar

  EDU-03        Materi                        P0 \[x\]         Erosion,
                morphology                                     dilation,
                                                               opening, closing
                                                               dijelaskan

  EDU-04        Materi                        P0 \[x\]         Metode
                enhancement                                    implementasi
                                                               dijelaskan

  EDU-05        Materi                        P0 \[x\]         Lossy/lossless
                compression                                    dan format
                                                               dijelaskan

  EDU-06        Rumus dan                     P1 \[/\]         Sesuai teori
                visualisasi                                    

  EDU-07        Mini quiz                     P2 \[x\]         Jawaban dan
                                                               feedback
                                                               berfungsi

  EDU-08        Link materi ke                P1 \[x\]         Membuka modul
                workspace                                      yang sesuai
  -----------------------------------------------------------------------------

## 4. Segmentation

  ---------------------------------------------------------------------------
  ID            Tugas                  Prioritas Status        Kriteria
                                                               selesai
  ------------- -------------- ----------------- ------------- --------------
  SEG-01        Otsu                          P0 \[ \]         Mask valid
                Thresholding                                   pada sampel
                                                               uji

  SEG-02        Adaptive                      P1 \[ \]         Parameter
                Thresholding                                   tervalidasi

  SEG-03        HSV                           P1 \[ \]         Rentang HSV
                Segmentation                                   dapat diatur

  SEG-04        GrabCut                       P1 \[ \]         ROI/petunjuk
                                                               awal berfungsi

  SEG-05        Erosion dan                   P0 \[ \]         Bekerja pada
                Dilation                                       mask

  SEG-06        Opening dan                   P0 \[ \]         Bekerja pada
                Closing                                        mask

  SEG-07        Mask,                         P0 \[ \]         Output tampil
                extracted                                      dan dapat
                object,                                        dibandingkan
                overlay                                        

  SEG-08        UI parameter                  P0 \[ \]         Kontrol sesuai
                segmentation                                   algoritma

  SEG-09        IoU, Dice,                    P1 \[ \]         Hanya dengan
                Pixel Accuracy                                 ground truth
                                                               valid
  ---------------------------------------------------------------------------

## 5. Enhancement

  ID       Tugas                          Prioritas Status   Kriteria selesai
  -------- ---------------------------- ----------- -------- --------------------------------
  ENH-01   Gamma Correction                      P0 \[ \]    Parameter berpengaruh benar
  ENH-02   CLAHE                                 P1 \[ \]    Hasil dan parameter tampil
  ENH-03   Median Filter                         P1 \[ \]    Kernel tervalidasi
  ENH-04   Gaussian Filter                       P1 \[ \]    Kernel/sigma ditangani
  ENH-05   Unsharp Masking                       P2 \[ \]    Strength dapat diatur
  ENH-06   Before/after dan histogram            P1 \[ \]    Perbandingan tampil
  ENH-07   MSE, PSNR, SSIM                       P1 \[ \]    Memakai citra referensi sesuai

## 6. Compression

  --------------------------------------------------------------------------
  ID            Tugas                 Prioritas Status        Kriteria
                                                              selesai
  ------------- ------------- ----------------- ------------- --------------
  CMP-01        JPEG                         P0 \[ \]         File hasil
                                                              valid

  CMP-02        PNG                          P0 \[ \]         File hasil
                                                              valid

  CMP-03        WebP                         P1 \[ \]         Codec tersedia
                                                              dan file valid

  CMP-04        UI format dan                P0 \[ \]         Opsi sesuai
                quality                                       format

  CMP-05        Ukuran dan                   P0 \[ \]         Berdasarkan
                saving                                        byte aktual
                percentage                                    

  CMP-06        Preview dan                  P0 \[ \]         File unduhan
                download                                      dapat dibuka

  CMP-07        PSNR/SSIM                    P1 \[ \]         Dibandingkan
                lossy                                         dengan input
                                                              referensi
  --------------------------------------------------------------------------

## 7. Integrasi dan Testing

  ---------------------------------------------------------------------------------
  ID            Tugas                    Prioritas Status        Kriteria selesai
  ------------- ---------------- ----------------- ------------- ------------------
  INT-01        Integrasi                       P0 \[ \]         Request/response
                Next.js--Flask                                   berjalan

  INT-02        Dokumentasi                     P0 \[ \]         Field dan tipe
                kontrak API                                      konsisten

  INT-03        Halaman Analysis                P1 \[ \]         Data aktual
                & Results                                        ditampilkan

  INT-04        Uji format tidak                P0 \[ \]         Ditolak dengan
                didukung                                         pesan aman

  INT-05        Uji file                        P0 \[ \]         Server tidak crash
                rusak/kosong                                     

  INT-06        Uji file/dimensi                P0 \[ \]         Ditangani sesuai
                besar                                            batas

  INT-07        Uji tiga alur                   P0 \[ \]         Semua modul
                end-to-end                                       berhasil

  INT-08        Uji responsif                   P1 \[ \]         Kontrol mudah
                dan                                              digunakan
                aksesibilitas                                    

  INT-09        Perbaiki bug                    P0 \[ \]         Tidak ada blocker
                blocker                                          yang diketahui
  ---------------------------------------------------------------------------------

## 8. Dataset dan Evaluasi

  ---------------------------------------------------------------------------
  ID            Tugas                  Prioritas Status        Kriteria
                                                               selesai
  ------------- -------------- ----------------- ------------- --------------
  DAT-01        Pilih dataset                 P0 \[ \]         Sumber dan
                dan catat                                      ketentuan
                sumber                                         penggunaan
                                                               dicatat

  DAT-02        Pasangkan                     P0 \[ \]         Pasangan
                image dan                                      terpetakan
                ground truth                                   

  DAT-03        Sampel uji                    P0 \[ \]         Ground truth
                segmentation                                   tersedia untuk
                                                               metrik

  DAT-04        Citra                         P1 \[ \]         Referensi dan
                enhancement                                    input tersedia
                dan versi                                      
                degradasi                                      

  DAT-05        Sampel                        P0 \[ \]         Input sama
                compression                                    untuk
                                                               perbandingan

  DAT-06        Catat hasil                   P0 \[ \]         Angka berasal
                eksperimen                                     dari pengujian
                                                               aktual
  ---------------------------------------------------------------------------

## 9. Dokumentasi dan Presentasi

  ---------------------------------------------------------------------------
  ID            Tugas                  Prioritas Status        Kriteria
                                                               selesai
  ------------- -------------- ----------------- ------------- --------------
  DOC-01        Finalisasi PRD                P0 \[ \]         Sesuai
                dan                                            implementasi
                Architecture                                   final

  DOC-02        README                        P0 \[ \]         Anggota lain
                instalasi dan                                  dapat
                penggunaan                                     menjalankan

  DOC-03        Laporan                       P0 \[ \]         Tujuan,
                ringkas                                        metode, hasil,
                                                               kesimpulan

  DOC-04        Laporan Word                  P0 \[ \]         Analisis dan
                lengkap                                        pengujian
                                                               tercakup

  DOC-05        PPT pitching                  P0 \[ \]         Ringkas dan
                                                               berbasis bukti

  DOC-06        Video                         P0 \[ \]         Semua anggota
                presentasi                                     menjelaskan
                                                               modul

  DOC-07        Final QA dan                  P0 \[ \]         Build dan demo
                demo                                           diperiksa
  ---------------------------------------------------------------------------

## 10. Pembagian Tim (Kelompok 7)

-   Anggota 1: Archie Arya Manggala (`1062336`) — Segmentation dan Morphology.
-   Anggota 2: Muhammad Kalam Sabili (`1062351`) — Enhancement.
-   Anggota 3: Satria Agus Darma (`1062357`) — Compression.
-   Bersama: integrasi API, UI/UX, testing, dataset, dokumentasi, PPT,
    dan video.

## 11. Definition of Done

Fitur dapat ditandai selesai jika kebutuhan jelas, implementasi
berjalan, input tervalidasi, error ditangani, test relevan lulus, UI
sesuai response, tidak ada hasil/metrik rekaan, dokumentasi diperbarui,
dan tidak merusak fitur lain.
