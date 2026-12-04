import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Cpu,
  FileArchive,
  Layers,
  ScanSearch,
  Sparkles,
  Sliders,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { BeforeAfterSlider } from "@/components/preview/BeforeAfterSlider";
import { UI_PREVIEW_SAMPLES } from "@/lib/uiPreviewSamples";

export default function HomePage() {
  const modules = [
    {
      title: "Image Segmentation",
      tag: "MODUL 01 · MASK & MORPHOLOGY",
      description:
        "Pisahkan objek dari latar menggunakan Otsu, Adaptive Thresholding, HSV Color Range, atau GrabCut, lalu haluskan mask melalui Erosion, Dilation, Opening, dan Closing.",
      href: "/segmentation",
      learningHref: "/learning/segmentation",
      icon: ScanSearch,
      metrics: "Output: Mask · Extracted · Overlay · IoU / Dice",
      accent: "border-[#6819F5]/45 hover:border-[#6819F5]",
    },
    {
      title: "Image Enhancement",
      tag: "MODUL 02 · CONTRAST & FILTERING",
      description:
        "Perbaiki citra redup atau bernoise dengan Gamma Correction, CLAHE (LAB luminance), Median Filter, Gaussian Filter, dan Unsharp Masking lengkap dengan grafik histogram.",
      href: "/enhancement",
      learningHref: "/learning/enhancement",
      icon: Sparkles,
      metrics: "Output: Before/After · Histogram · MSE / PSNR / SSIM",
      accent: "border-[#45F5C0]/40 hover:border-[#45F5C0]",
    },
    {
      title: "Image Compression",
      tag: "MODUL 03 · CODEC & EFFICIENCY",
      description:
        "Evaluasi efisiensi penyimpanan JPEG, PNG, dan WebP dengan kontrol faktor kualitas, perbandingan ukuran byte aktual, saving percentage, serta distorsi lossy.",
      href: "/compression",
      learningHref: "/learning/compression",
      icon: FileArchive,
      metrics: "Output: Actual Bytes · Saving % · Ratio · PSNR",
      accent: "border-[#8B4DFF]/40 hover:border-[#8B4DFF]",
    },
  ];

  const pipelineSteps = [
    {
      step: "01",
      title: "Pelajari Konsep",
      desc: "Pahami teori, rumus matematis, dan keterbatasan tiap metode di Learning Center.",
    },
    {
      step: "02",
      title: "Unggah & Validasi",
      desc: "Masukkan citra PNG, JPG, atau WebP beserta ground-truth/referensi opsional.",
    },
    {
      step: "03",
      title: "Tuning & Eksekusi",
      desc: "Atur parameter algoritma secara interaktif dan kirim ke backend Flask + OpenCV.",
    },
    {
      step: "04",
      title: "Bandingkan & Unduh",
      desc: "Inspeksi slider before/after, metrik terverifikasi, lalu unduh berkas hasil.",
    },
  ];

  return (
    <PageContainer className="py-10 sm:py-14">
      {/* Hero Section */}
      <section className="grid grid-cols-1 items-center gap-10 pb-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#45F5C0]/35 bg-[#45F5C0]/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#45F5C0]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#45F5C0] animate-pulse-soft" />
            Digital Image Processing Studio
          </span>

          <h1 className="mt-5 font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Eksplorasi Teori &amp; Praktik{" "}
            <span className="bg-gradient-to-r from-[#8B4DFF] via-[#6819F5] to-[#45F5C0] bg-clip-text text-transparent">
              Computer Vision
            </span>{" "}
            dalam Satu Lab.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1B2] sm:text-lg">
            IMAGE LAB menyatukan materi terstruktur dengan workspace eksperimen
            visual untuk <strong className="font-medium text-white">Segmentation</strong>,{" "}
            <strong className="font-medium text-white">Enhancement</strong>, dan{" "}
            <strong className="font-medium text-white">Compression</strong> berbasis
            Next.js serta Python Flask + OpenCV.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/segmentation"
              className="inline-flex items-center gap-2 rounded-xl bg-[#6819F5] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_28px_rgba(104,25,245,0.45)] transition-all hover:bg-[#7A35FF]"
            >
              Mulai Praktik di Workspace
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/learning"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#15151A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#45F5C0]/60 hover:text-[#45F5C0]"
            >
              <BookOpen className="h-4 w-4 text-[#45F5C0]" />
              Buka Learning Center
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/8 pt-6">
            <div>
              <p className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                3 Modul
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#6E6E80]">
                Seg · Enh · Comp
              </p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-display)] text-xl font-bold text-[#45F5C0] sm:text-2xl">
                OpenCV
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#6E6E80]">
                Flask REST Pipeline
              </p>
            </div>
            <div>
              <p className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                0% Rekaan
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#6E6E80]">
                Metrik Berbasis Bukti
              </p>
            </div>
          </div>
        </div>

        {/* Hero Interactive Optical Showcase */}
        <div className="lg:col-span-6">
          <div className="studio-panel relative overflow-hidden rounded-2xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/8 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#6819F5]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#45F5C0]" />
                <span className="font-mono text-xs text-[#D8D8E4]">
                  OPTICAL VIEWPORT · BEFORE / AFTER PREVIEW
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#6E6E80]">
                INTERACTIVE SLIDER
              </span>
            </div>

            <BeforeAfterSlider
              beforeSrc={UI_PREVIEW_SAMPLES.segmentation.original}
              afterSrc={UI_PREVIEW_SAMPLES.segmentation.overlay}
              beforeLabel="Input Target"
              afterLabel="Overlay Ilustrasi"
              beforeAlt="Ilustrasi input target"
              afterAlt="Ilustrasi overlay segmentasi"
              previewNotice="Ilustrasi Preview UI"
            />
          </div>
        </div>
      </section>

      {/* Three Core Engines */}
      <section aria-labelledby="modules-heading" className="py-10">
        <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#45F5C0]">
              Core Workspaces
            </span>
            <h2
              id="modules-heading"
              className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl"
            >
              Tiga Modul Pengolahan Citra
            </h2>
          </div>
          <Link
            href="/analysis"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#A1A1B2] transition-colors hover:text-[#45F5C0]"
          >
            Lihat Ringkasan Analysis &amp; Results
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <article
                key={mod.title}
                className={`studio-panel studio-panel-hover flex flex-col justify-between rounded-2xl border p-6 ${mod.accent}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#1B1B24] text-[#45F5C0]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#6E6E80]">
                      {mod.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                    {mod.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1B2]">
                    {mod.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/8 pt-4">
                  <p className="font-mono text-[11px] text-[#6E6E80]">
                    {mod.metrics}
                  </p>
                  <div className="mt-4 flex items-center justify-between gap-3">
                    <Link
                      href={mod.href}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#6819F5] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7A35FF]"
                    >
                      Buka Studio
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={mod.learningHref}
                      className="text-xs font-medium text-[#A1A1B2] transition-colors hover:text-[#45F5C0]"
                    >
                      Pelajari Teori →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Workflow Architecture Section */}
      <section aria-labelledby="workflow-heading" className="py-10">
        <div className="studio-panel rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/8 pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#A77BFF]">
                Architecture Pipeline
              </span>
              <h2
                id="workflow-heading"
                className="mt-1.5 font-[family-name:var(--font-display)] text-2xl font-bold text-white"
              >
                Alur Kerja Laboratorium
              </h2>
            </div>
            <div className="flex items-center gap-4 font-mono text-xs text-[#A1A1B2]">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-[#6819F5]" />
                Next.js UI
              </span>
              <span>→</span>
              <span className="inline-flex items-center gap-1.5">
                <Sliders className="h-4 w-4 text-[#45F5C0]" />
                REST API
              </span>
              <span>→</span>
              <span className="inline-flex items-center gap-1.5">
                <Cpu className="h-4 w-4 text-[#A77BFF]" />
                Flask OpenCV
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pipelineSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-white/8 bg-[#121217] p-4"
              >
                <span className="font-mono text-xs font-bold text-[#45F5C0]">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1B2]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
