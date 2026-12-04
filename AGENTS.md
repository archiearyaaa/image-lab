# AGENTS.md --- IMAGE LAB

## AI Coding Instructions

Instruksi wajib untuk AI coding agent dan kontributor yang menggunakan
AI.

## 1. Konteks Proyek

IMAGE LAB adalah platform web pembelajaran dan praktik pengolahan citra
digital. - Frontend: Next.js, React, TypeScript, Tailwind CSS. -
Backend: Python Flask. - Pemrosesan: OpenCV, NumPy, Pillow. - Grafik:
Recharts. - SQLite hanya opsional untuk metadata riwayat.

Jangan mengasumsikan proyek menggunakan Flutter, Dart, atau database
lokal aplikasi mobile.

## 2. Aturan Umum

1.  Baca PRD, ARCHITECTURE, TODO, dan WORKFLOW sebelum perubahan besar.
2.  Periksa kode dan pola yang sudah ada sebelum membuat file.
3.  Ikuti versi dependency dan konvensi proyek.
4.  Jangan mengganti framework, arsitektur, dependency inti, atau
    kontrak API tanpa persetujuan.
5.  Hindari perubahan yang tidak terkait permintaan.
6.  Jangan menghapus atau menimpa pekerjaan pengguna tanpa izin.
7.  Jangan menyatakan fitur selesai sebelum diuji.
8.  Jika persyaratan ambigu atau bertentangan, minta klarifikasi.

## 3. Frontend Next.js

-   Gunakan TypeScript.
-   Ikuti App Router.
-   Gunakan Server Components secara default; tambahkan `"use client"`
    hanya saat membutuhkan state/event/browser API.
-   Pisahkan UI reusable ke `components/`, API ke `services/`, tipe ke
    `types/`.
-   Hindari `any`.
-   Tangani loading, empty, success, dan error state.
-   Jangan menjalankan algoritma OpenCV di frontend.
-   Jangan menyimpan secret backend di `NEXT_PUBLIC_*`.
-   Gunakan label, fokus keyboard, dan alt text yang sesuai.
-   Pertahankan warna IMAGE LAB: Onyx Black `#101010`, Electric Indigo
    `#6819F5`, Tropical Mint `#45F5C0`.

## 4. Backend Python

-   Gunakan Flask sesuai arsitektur.
-   Pisahkan route, service, algoritma, evaluasi, dan utility.
-   Algoritma harus dapat diuji tanpa menjalankan server.
-   Gunakan nama deskriptif dan type hints bila membantu.
-   Tangani exception secara spesifik.
-   Jangan mengembalikan stack trace atau path lokal ke pengguna.
-   Validasi file dan parameter di backend.
-   Gunakan nama file acak/aman.
-   Jangan gunakan `eval`, `exec`, atau mengeksekusi konten upload.

## 5. Aturan Pengolahan Citra

-   Pastikan ruang warna dan channel diketahui: BGR, RGB, grayscale,
    HSV, atau LAB.
-   Validasi citra `None`, dimensi, channel, dan tipe data.
-   Validasi kernel positif dan ganjil sesuai algoritma.
-   Terapkan morphology pada mask/citra yang sesuai.
-   Gunakan `cv2.erode` dan `cv2.dilate` untuk erosion/dilation.
-   Gunakan `cv2.morphologyEx` dengan `MORPH_OPEN`/`MORPH_CLOSE` untuk
    opening/closing.
-   Otsu memerlukan input grayscale atau format sesuai.
-   Adaptive threshold memerlukan block size ganjil yang valid.
-   HSV segmentation harus memperhatikan rentang HSV OpenCV.
-   GrabCut memerlukan rectangle atau mask/petunjuk awal.
-   Jangan menyatakan satu algoritma cocok untuk semua citra.
-   Hindari mengubah citra input secara in-place jika memengaruhi proses
    lain.

## 6. Metrik

-   IoU, Dice, Pixel Accuracy memerlukan prediksi mask dan ground truth
    yang sejajar.
-   MSE, PSNR, SSIM memerlukan citra referensi yang sesuai.
-   Compression ratio dan saving percentage dihitung dari ukuran file
    aktual.
-   Jangan mengarang angka eksperimen atau metrik.
-   Jika prasyarat tidak tersedia, kembalikan `null`/status tidak
    tersedia dengan alasan.
-   Dokumentasikan definisi, satuan, dan asumsi metrik.

## 7. API

-   Pertahankan kontrak di ARCHITECTURE.
-   Validasi field wajib, tipe, rentang, dan enum.
-   Gunakan HTTP status yang sesuai.
-   Response sukses/error harus konsisten.
-   Prioritaskan multipart upload untuk file, bukan base64 JSON tanpa
    alasan.
-   Batasi CORS pada origin frontend yang diperlukan.
-   Jangan mengubah endpoint/response tanpa memperbarui frontend,
    dokumentasi, dan test.

## 8. SQLite

SQLite opsional untuk metadata history, bukan penyimpanan blob gambar
besar. Sebelum mengubah skema: 1. Periksa skema dan pemakaiannya. 2.
Jelaskan perubahan dan dampak. 3. Buat migrasi yang aman dan dapat
diulang. 4. Pertahankan data yang ada. 5. Uji database baru dan database
berisi data.

Gunakan parameterized queries. Jangan hapus tabel, kolom, atau data
tanpa persetujuan eksplisit.

## 9. Keamanan Upload

-   Batasi format, ukuran, dimensi, dan jumlah piksel.
-   Periksa kemampuan decoder membaca file.
-   Buat nama file acak dan aman.
-   Cegah path traversal.
-   Simpan hanya pada direktori yang ditentukan.
-   Bersihkan file sementara sesuai kebijakan.
-   Jangan mengembalikan path absolut.
-   Jangan membuka path yang dikirim pengguna tanpa validasi.

## 10. Testing

Sebelum menyatakan selesai: - Jalankan lint/type-check/build frontend
yang tersedia. - Jalankan unit test backend. - Uji API input valid dan
invalid. - Uji file rusak, format tidak didukung, dan parameter di luar
rentang. - Uji integrasi untuk perubahan alur frontend-backend. -
Laporkan perintah dan hasil secara jujur.

Jika test tidak dapat dijalankan, jelaskan penyebabnya.

## 11. Dokumentasi dan Pelaporan

-   Perbarui README/Architecture saat cara menjalankan, endpoint, skema,
    atau dependency berubah.
-   Perbarui TODO hanya berdasarkan progres terverifikasi.
-   Jangan mengisi identitas anggota yang belum diberikan.
-   Jangan menambah dependency jika yang tersedia sudah cukup.

Setelah bekerja, laporkan ringkasan, file berubah, dependency/config
yang berubah, test dan hasil, hal belum selesai/risiko, serta langkah
berikutnya.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
