import type { ModuleType } from "@/types/api";

export interface TopicSection {
  id: string;
  title: string;
  summary: string;
  howItWorks: string[];
  formula?: string;
  formulaNote?: string;
  strengths: string[];
  limitations: string[];
  applications: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LearningModuleSpec {
  slug: ModuleType;
  title: string;
  tagline: string;
  overview: string;
  workspaceHref: string;
  workspaceLabel: string;
  accent: "indigo" | "mint";
  keyMetrics: { name: string; requirement: string }[];
  topics: TopicSection[];
  quiz: QuizQuestion[];
}

export const LEARNING_MODULES: Record<ModuleType, LearningModuleSpec> = {
  segmentation: {
    slug: "segmentation",
    title: "Image Segmentation & Morphology",
    tagline: "Pemisahan objek, pembentukan binary mask, dan pemurnian struktur piksel.",
    overview:
      "Segmentasi citra membagi citra digital menjadi region atau objek bermakna (foreground vs background). Operasi morfologi selanjutnya menyempurnakan mask biner dengan menghilangkan derau kecil atau menutup celah pada objek.",
    workspaceHref: "/segmentation",
    workspaceLabel: "Buka Segmentation Studio",
    accent: "indigo",
    keyMetrics: [
      {
        name: "IoU (Jaccard Index)",
        requirement: "Memerlukan ground-truth mask biner dengan dimensi sejajar.",
      },
      {
        name: "Dice Coefficient (F1)",
        requirement: "Memerlukan ground-truth mask biner dengan dimensi sejajar.",
      },
      {
        name: "Pixel Accuracy",
        requirement: "Proporsi piksel cocok terhadap ground-truth mask.",
      },
    ],
    topics: [
      {
        id: "otsu",
        title: "Otsu Thresholding",
        summary:
          "Menentukan nilai ambang (threshold) global secara otomatis dari histogram grayscale tanpa memilih angka threshold manual.",
        howItWorks: [
          "Konversi citra input BGR/RGB ke skala keabuan (grayscale 0–255).",
          "Hitung distribusi probabilitas intensitas piksel pada histogram.",
          "Cari threshold t yang memaksimalkan varians antar-kelas (between-class variance) antara latar dan objek.",
        ],
        formula: "σ_B²(t) = ω₀(t) · ω₁(t) · [μ₀(t) − μ₁(t)]²",
        formulaNote:
          "ω₀, ω₁ adalah bobot probabilitas kedua kelas; μ₀, μ₁ adalah rata-rata intensitas masing-masing kelas.",
        strengths: [
          "Otomatis tanpa perlu tebak-tebakan threshold manual.",
          "Sangat cepat dan stabil untuk citra dengan histogram bimodal.",
        ],
        limitations: [
          "Kurang efektif jika pencahayaan citra tidak merata.",
          "Bisa gagal pada citra dengan objek terlalu kecil dibanding latar.",
        ],
        applications: [
          "Ekstraksi dokumen/teks berlatar terang.",
          "Inspeksi siluet objek industri dengan pencahayaan terkontrol.",
        ],
      },
      {
        id: "adaptive",
        title: "Adaptive Thresholding",
        summary:
          "Menghitung threshold lokal yang berbeda-beda pada tiap wilayah kecil (block size) untuk menangani gradasi bayangan atau pencahayaan tidak seragam.",
        howItWorks: [
          "Konversi citra menjadi grayscale tunggal.",
          "Untuk tiap piksel, hitung rata-rata (Mean) atau rata-rata berbobot Gaussian di area bertetangga sebesar block_size × block_size (wajib bilangan ganjil ≥ 3).",
          "Kurangi hasil rata-rata lokal dengan konstanta C untuk menghasilkan mask biner.",
        ],
        formula: "T(x, y) = μ_local(x, y) − C",
        formulaNote:
          "Nilai block_size harus ganjil (mis. 11, 15, 21) agar jendela lokal memiliki titik pusat simetris.",
        strengths: [
          "Tahan terhadap bayangan dan gradien pencahayaan.",
          "Ideal untuk pemindaian teks atau citra dokumen nyata.",
        ],
        limitations: [
          "Sensitif terhadap pemilihan block_size dan konstanta C.",
          "Area polos berisiko memunculkan noise acak.",
        ],
        applications: [
          "OCR dan pemindaian kertas foto kamera.",
          "Segmentasi pembuluh/tekstur tipis.",
        ],
      },
      {
        id: "hsv",
        title: "HSV Color Segmentation",
        summary:
          "Memisahkan objek berdasarkan rentang warna pada ruang warna Hue–Saturation–Value yang memisahkan informasi warna murni dari kecerahan.",
        howItWorks: [
          "Konversi citra BGR ke ruang warna HSV (pada OpenCV: H = 0–179, S = 0–255, V = 0–255).",
          "Tentukan batas bawah (lower) dan batas atas (upper) HSV target warna.",
          "Terapkan fungsi ambang rentang (inRange) untuk menghasilkan binary mask.",
        ],
        formula: "Mask(x,y) = 1 jika H∈[H_min,H_max] ∧ S∈[S_min,S_max] ∧ V∈[V_min,V_max]",
        formulaNote:
          "OpenCV memetakan sudut Hue 0–360° menjadi 0–179 agar muat dalam 8-bit uint8.",
        strengths: [
          "Lebih tahan terhadap variasi bayangan dibanding RGB mentah.",
          "Intuitif untuk mendeteksi objek dengan warna khas.",
        ],
        limitations: [
          "Kesulitan membedakan objek yang warnanya menyatu dengan latar.",
          "Warna merah berada di ujung 0 dan 179 pada skala Hue OpenCV.",
        ],
        applications: [
          "Deteksi rambu lalu lintas, objek robotik, dan buah/daun.",
          "Chroma keying sederhana.",
        ],
      },
      {
        id: "grabcut",
        title: "GrabCut (Interactive Foreground Extraction)",
        summary:
          "Algoritma segmentasi berbasis graf dan Gaussian Mixture Model (GMM) yang memisahkan objek utama dari latar menggunakan kotak wilayah awal (ROI).",
        howItWorks: [
          "Pengguna menentukan kotak ROI (x, y, width, height) yang melingkupi objek.",
          "Model GMM memetakan distribusi warna foreground dan background.",
          "Algoritma Min-Cut / Graph Cut memperbarui label piksel secara iteratif hingga konvergen.",
        ],
        strengths: [
          "Mampu memisahkan objek kompleks dengan latar bertekstur.",
          "Hasil tepi jauh lebih halus daripada thresholding sederhana.",
        ],
        limitations: [
          "Membutuhkan inisialisasi ROI/mask dari pengguna.",
          "Lebih lambat secara komputasi pada citra resolusi tinggi.",
        ],
        applications: [
          "Penghapusan latar foto produk dan potret.",
          "Ekstraksi objek spesifik pada dataset kurasi.",
        ],
      },
      {
        id: "morphology",
        title: "Operasi Morfologi (Erosion, Dilation, Opening, Closing)",
        summary:
          "Operasi berbasis elemen struktur (kernel ganjil) yang diterapkan pada binary mask untuk memperbaiki bentuk dan menghilangkan cacat segmentasi.",
        howItWorks: [
          "Erosion (cv2.erode): mengikis tepi foreground untuk menghapus bintik noise putih kecil.",
          "Dilation (cv2.dilate): memperlebar foreground untuk menyambung tepi terputus.",
          "Opening (MORPH_OPEN = erode lalu dilate): membersihkan noise luar tanpa mengecilkan objek utama secara drastis.",
          "Closing (MORPH_CLOSE = dilate lalu erode): menutup lubang hitam kecil di dalam objek.",
        ],
        formula: "Opening: A ∘ B = (A ⊖ B) ⊕ B   |   Closing: A • B = (A ⊕ B) ⊖ B",
        formulaNote:
          "Operasi morfologi bekerja tepat pada binary mask hasil segmentasi, bukan langsung memodifikasi citra RGB secara sembarangan.",
        strengths: [
          "Memperbaiki mask kasar menjadi jauh lebih bersih sebelum ekstraksi kontur.",
          "Ukuran kernel dan jumlah iterasi mudah dikontrol.",
        ],
        limitations: [
          "Kernel terlalu besar dapat menghilangkan detail objek tipis.",
          "Iterasi berlebih mengubah bentuk geometris asli objek.",
        ],
        applications: [
          "Post-processing mask hasil Otsu, Adaptive, atau HSV.",
          "Penghitungan jumlah objek/kontur yang terpisah.",
        ],
      },
    ],
    quiz: [
      {
        id: "seg-q1",
        question:
          "Berapakah rentang nilai Hue (H) pada ruang warna HSV di OpenCV 8-bit?",
        options: ["0 sampai 255", "0 sampai 179", "0 sampai 360", "-128 sampai 127"],
        correctIndex: 1,
        explanation:
          "Pada OpenCV uint8, nilai Hue 0–360° dibagi dua menjadi 0–179 agar dapat disimpan dalam 1 byte (0–255).",
      },
      {
        id: "seg-q2",
        question:
          "Operasi morfologi manakah yang paling tepat untuk menutup lubang hitam kecil di dalam objek foreground tanpa membesarkan ukuran total objek secara signifikan?",
        options: ["Erosion", "Dilation", "Opening", "Closing"],
        correctIndex: 3,
        explanation:
          "Closing (dilate diikuti erode) mengisi celah/lubang kecil di dalam mask putih sambil menjaga skala luar objek relatif stabil.",
      },
    ],
  },
  enhancement: {
    slug: "enhancement",
    title: "Image Enhancement",
    tagline: "Peningkatan kontras, pencahayaan, pengurangan derau, dan ketajaman visual.",
    overview:
      "Image Enhancement memperbaiki kualitas visual citra agar detail penting lebih jelas dilihat manusia maupun sistem visi komputer. Evaluasi kuantitatif memerlukan citra referensi bersih yang sepadan.",
    workspaceHref: "/enhancement",
    workspaceLabel: "Buka Enhancement Studio",
    accent: "mint",
    keyMetrics: [
      {
        name: "MSE (Mean Squared Error)",
        requirement: "Memerlukan citra referensi bersih dengan ukuran & channel sejajar.",
      },
      {
        name: "PSNR (Peak Signal-to-Noise Ratio)",
        requirement: "Dihitung dalam dB terhadap citra referensi yang sesuai.",
      },
      {
        name: "SSIM (Structural Similarity)",
        requirement: "Rentang 0–1 membandingkan struktur terhadap citra referensi.",
      },
    ],
    topics: [
      {
        id: "gamma",
        title: "Gamma Correction",
        summary:
          "Transformasi non-linear terhadap intensitas piksel untuk mencerahkan area gelap (γ < 1) atau menggelapkan citra terlalu terang (γ > 1).",
        howItWorks: [
          "Normalisasi intensitas piksel 0–255 ke rentang [0, 1].",
          "Pangkatkan nilai piksel dengan eksponen gamma (γ) menggunakan Lookup Table (LUT).",
          "Kembalikan ke skala 0–255 dan lakukan clipping agar aman di tipe uint8.",
        ],
        formula: "I_out = 255 · (I_in / 255)^γ",
        formulaNote:
          "Jika γ < 1 bayangan diangkat (lebih terang); jika γ > 1 midtone digelapkan.",
        strengths: [
          "Cepat via Lookup Table (O(1) per piksel) dan menjaga rona warna relatif alami.",
          "Sangat efektif untuk citra underexposed atau overexposed.",
        ],
        limitations: [
          "Gamma ekstrem dapat meningkatkan noise di area bayangan gelap.",
          "Tidak memperbaiki kontras lokal jika rentang dinamis sangat sempit.",
        ],
        applications: [
          "Koreksi pencahayaan foto malam atau backlight.",
          "Kalibrasi tampilan monitor/kamera.",
        ],
      },
      {
        id: "clahe",
        title: "CLAHE (Contrast Limited Adaptive Histogram Equalization)",
        summary:
          "Meratakan histogram secara lokal per petak (tile) dengan batas amplifikasi (clipLimit) sehingga kontras meningkat tanpa meledakkan noise.",
        howItWorks: [
          "Untuk citra berwarna, konversi BGR ke ruang LAB agar hanya kanal L (Luminance) yang ditingkatkan tanpa merusak warna.",
          "Bagi kanal L menjadi grid kecil (mis. 8×8 tile).",
          "Lakukan histogram equalization dengan pemotongan puncak (clipLimit) lalu gabungkan kembali ke BGR.",
        ],
        formula: "clip_limit → membatasi gradien CDF lokal tiap tile",
        strengths: [
          "Menonjolkan detail tekstur halus pada citra medis maupun foto berkabut.",
          "Menjaga saturasi warna tetap natural ketika diproses di kanal L (LAB).",
        ],
        limitations: [
          "Nilai clipLimit terlalu tinggi tetap memunculkan artefak granular pada area polos.",
        ],
        applications: [
          "Citra X-ray/MRI medis, citra bawah air, dan pengawasan malam.",
        ],
      },
      {
        id: "median",
        title: "Median Filter",
        summary:
          "Filter spasial non-linear yang mengganti setiap piksel dengan nilai median piksel tetangganya, sangat efektif meredam noise bintik (salt-and-pepper).",
        howItWorks: [
          "Gunakan kernel berdimensi ganjil (3, 5, 7, dst.).",
          "Urutkan seluruh nilai piksel dalam jendela kernel.",
          "Pilih nilai tengah (median) sebagai output piksel pusat.",
        ],
        strengths: [
          "Menghilangkan impulse noise tanpa membuat tepi objek terlalu buram seperti filter rata-rata.",
        ],
        limitations: [
          "Kernel besar membuat tekstur halus hilang dan tampak seperti lukisan cat minyak.",
        ],
        applications: [
          "Pembersihan bintik sensor kamera dan noise transmisi digital.",
        ],
      },
      {
        id: "gaussian",
        title: "Gaussian Filter",
        summary:
          "Filter linear berbobot distribusi Gaussian untuk memperhalus citra (smoothing) dan meredam noise Gaussian berfrekuensi tinggi.",
        howItWorks: [
          "Bangun kernel 2D simetris mengikuti kurva distribusi normal (ditentukan oleh kernel_size ganjil & sigma σ).",
          "Konvolusikan kernel terhadap citra sehingga piksel pusat memiliki bobot terbesar.",
        ],
        formula: "G(x, y) = (1 / 2πσ²) · exp(−(x² + y²) / 2σ²)",
        strengths: [
          "Menghasilkan blur yang halus dan bebas artefak kotak.",
          "Sering dipakai sebagai tahap pra-pemrosesan sebelum deteksi tepi.",
        ],
        limitations: [
          "Mengaburkan tepi tajam jika sigma/kernel terlalu besar.",
        ],
        applications: [
          "Reduksi noise kamera dan fondasi algoritma Unsharp Masking / Canny.",
        ],
      },
      {
        id: "unsharp",
        title: "Unsharp Masking",
        summary:
          "Teknik penajaman tepi dengan menambahkan kembali selisih antara citra asli dan versi Gaussian blur-nya.",
        howItWorks: [
          "Buat versi blur dari citra asli menggunakan Gaussian Blur.",
          "Hitung high-frequency detail mask = Asli − Blur.",
          "Tambahkan kembali detail berbobot strength (amount) lalu clipping ke [0, 255].",
        ],
        formula: "I_sharp = clip(I + k · (I − I_blur), 0, 255)",
        strengths: [
          "Mempertajam detail tepi tanpa mengubah kecerahan rata-rata.",
        ],
        limitations: [
          "Strength berlebihan menimbulkan efek halo di sepanjang tepi kontras tinggi.",
        ],
        applications: [
          "Peningkatan ketajaman fotografi dan citra satelit.",
        ],
      },
    ],
    quiz: [
      {
        id: "enh-q1",
        question:
          "Mengapa CLAHE untuk citra berwarna sebaiknya diterapkan pada kanal L di ruang warna LAB daripada langsung per kanal BGR?",
        options: [
          "Agar ukuran file berkurang setengahnya",
          "Agar kontras meningkat tanpa menggeser rona warna asli",
          "Karena OpenCV tidak mendukung citra BGR",
          "Agar dimensi citra menjadi lebih besar",
        ],
        correctIndex: 1,
        explanation:
          "Memodifikasi R, G, B secara terpisah mengubah rasio warna, sedangkan memproses kanal L (Luminance) di ruang LAB menjaga komponen krominansi (a dan b).",
      },
      {
        id: "enh-q2",
        question:
          "Filter mana yang paling unggul menghilangkan noise bintik ekstrem (salt-and-pepper) sambil mempertahankan ketajaman tepi?",
        options: [
          "Gamma Correction",
          "Median Filter",
          "Unsharp Masking",
          "JPEG Compression",
        ],
        correctIndex: 1,
        explanation:
          "Median filter mengambil nilai tengah sehingga nilai ekstrem (0 atau 255 akibat salt-and-pepper) tereliminasi.",
      },
    ],
  },
  compression: {
    slug: "compression",
    title: "Image Compression",
    tagline: "Optimasi ukuran berkas melalui codec lossy & lossless secara terukur.",
    overview:
      "Kompresi citra menekan ukuran penyimpanan atau transmisi dengan menghilangkan redundansi spasial dan psikovisual. Perbandingan harus didasarkan pada ukuran byte file aktual dan evaluasi distorsi pada format lossy.",
    workspaceHref: "/compression",
    workspaceLabel: "Buka Compression Studio",
    accent: "indigo",
    keyMetrics: [
      {
        name: "Saving Percentage",
        requirement: "Dihitung langsung dari (OriginalBytes − OutputBytes) / OriginalBytes × 100%.",
      },
      {
        name: "Compression Ratio",
        requirement: "Rasio OriginalBytes : OutputBytes dari file aktual.",
      },
      {
        name: "PSNR & SSIM (Lossy)",
        requirement: "Membandingkan citra hasil decode kompresi terhadap input asli.",
      },
    ],
    topics: [
      {
        id: "lossy-lossless",
        title: "Lossy vs Lossless Compression",
        summary:
          "Lossless merekonstruksi setiap piksel secara identik saat didekompresi, sedangkan Lossy membuang informasi yang kurang sensitif bagi mata manusia demi ukuran file jauh lebih kecil.",
        howItWorks: [
          "Lossless memanfaatkan pengkodean entropi (Huffman/LZ77) untuk pola berulang tanpa menghilangkan data.",
          "Lossy mengubah citra ke domain frekuensi (seperti DCT) lalu melakukan kuantisasi koefisien frekuensi tinggi.",
        ],
        formula: "Saving (%) = ((Size_in − Size_out) / Size_in) × 100%",
        strengths: [
          "Lossy: rasio kompresi sangat tinggi untuk fotografi web.",
          "Lossless: nol degradasi visual, ideal untuk aset medis, UI, dan transparansi.",
        ],
        limitations: [
          "Kompresi lossy berulang dapat menumpuk artefak blok/ringing.",
          "Lossless menghasilkan ukuran file jauh lebih besar pada foto alami.",
        ],
        applications: [
          "Optimasi aset web, pengiriman citra cepat, dan pengarsipan citra.",
        ],
      },
      {
        id: "jpeg",
        title: "JPEG (DCT & Quality Factor)",
        summary:
          "Standar kompresi lossy populer berbasis transformasi kosinus diskrit (DCT) per blok 8×8 piksel pada ruang warna YCbCr.",
        howItWorks: [
          "Konversi RGB ke YCbCr (kecerahan Y dipisah dari krominansi Cb/Cr).",
          "Terapkan Discrete Cosine Transform (DCT) per blok 8×8.",
          "Kuantisasi koefisien sesuai Quality Factor (1–100) lalu kodekan dengan Huffman.",
        ],
        strengths: [
          "Ukuran file foto alami sangat kecil dengan kualitas visual tetap tinggi di quality 75–90.",
          "Didukung secara universal oleh seluruh browser dan perangkat.",
        ],
        limitations: [
          "Tidak mendukung kanal transparansi (alpha).",
          "Rentan artefak blok/mosquito noise pada teks tajam dan quality rendah.",
        ],
        applications: [
          "Fotografi digital, e-commerce, dan galeri web.",
        ],
      },
      {
        id: "png",
        title: "PNG (DEFLATE Lossless)",
        summary:
          "Format kompresi lossless berbasis algoritma DEFLATE (kombinasi LZ77 + Huffman) dengan dukungan penuh kanal alpha transparansi.",
        howItWorks: [
          "Terapkan pre-filtering baris piksel untuk memaksimalkan pola nol/berulang.",
          "Kompres aliran byte memakai DEFLATE tanpa membuang satu bit informasi piksel pun.",
        ],
        strengths: [
          "Kualitas identik 100% dengan sumber (PSNR tak hingga).",
          "Mendukung transparansi alpha dan teks/grafik vektor tajam.",
        ],
        limitations: [
          "Ukuran file foto kompleks jauh lebih besar dibanding JPEG/WebP.",
        ],
        applications: [
          "Mask segmentasi, grafik antarmuka, ikon, dan citra ilmiah bebas kehilangan data.",
        ],
      },
      {
        id: "webp",
        title: "WebP (Modern Web Codec)",
        summary:
          "Format modern yang mendukung mode lossy (prediksi intra-frame VP8) maupun lossless serta transparansi alpha dengan efisiensi ukuran lebih baik.",
        howItWorks: [
          "Mode Lossy memprediksi blok piksel dari tetangganya lalu mengkuantisasi residu.",
          "Mode Lossless memakai transformasi warna, pengurangan spasial, dan entropy coding khusus.",
        ],
        strengths: [
          "Rata-rata lebih kecil dibanding JPEG/PNG pada kualitas visual sebanding.",
          "Mendukung mode lossy maupun lossless serta transparansi.",
        ],
        limitations: [
          "Memerlukan decoder/codec WebP pada lingkungan sistem.",
        ],
        applications: [
          "Performa website modern dan distribusi media berbandwidth rendah.",
        ],
      },
    ],
    quiz: [
      {
        id: "cmp-q1",
        question:
          "Mengapa file PNG hasil kompresi bisa memiliki ukuran lebih besar daripada input JPEG asli?",
        options: [
          "Karena PNG menyimpan data secara lossless sehingga tidak membuang detail frekuensi tinggi hasil decode JPEG",
          "Karena PNG selalu menggandakan resolusi piksel",
          "Karena PNG menambahkan watermark tersembunyi",
          "Karena DEFLATE tidak bekerja pada gambar warna",
        ],
        correctIndex: 0,
        explanation:
          "Jika input awal adalah JPEG terkompresi lalu disimpan ulang menjadi PNG lossless, PNG harus menyimpan seluruh piksel (termasuk artefak JPEG) tanpa kompresi lossy sehingga file byte-nya bisa membengkak.",
      },
    ],
  },
};
