import React from "react";
import Link from "next/link";
import { ArrowRight, Cpu, Layers, ShieldCheck } from "lucide-react";
import { PageContainer, PageHeader } from "@/components/layout/PageContainer";

export const metadata = {
  title: "About IMAGE LAB",
  description:
    "Informasi tujuan proyek, arsitektur teknologi Next.js & Flask OpenCV, serta batasan ilmiah platform IMAGE LAB.",
};

export default function AboutPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="ABOUT PROJECT"
        title="Tentang IMAGE LAB"
        description="Platform pembelajaran dan praktik Pengolahan Citra Digital yang menjembatani teori konseptual dengan eksperimen parameter nyata."
        accent="indigo"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="studio-panel rounded-2xl p-6 lg:col-span-7">
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-white">
            Tujuan &amp; Filosofi Desain
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A1A1B2]">
            Banyak pelajar pemula kesulitan menghubungkan persamaan matematis
            pengolahan citra dengan dampak visualnya pada gambar nyata. IMAGE
            LAB dibangun sebagai laboratorium kerja visual—bukan sekadar
            dashboard angka—tempat pengguna dapat membaca konsep, mengubah
            parameter secara manual, memeriksa perubahan sebelum/sesudah, serta
            mengamati metrik evaluasi yang jujur sesuai ketersediaan referensi.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/8 bg-[#121216] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#45F5C0]">
                <Layers className="h-4 w-4" />
                Frontend Stack
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#D8D8E4]">
                Next.js (App Router), React, TypeScript, Tailwind CSS,
                Lucide Icons, Recharts, dan Axios untuk antarmuka responsif dan
                visualisasi interaktif.
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-[#121216] p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#A77BFF]">
                <Cpu className="h-4 w-4" />
                Backend Stack
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#D8D8E4]">
                Python Flask, Flask-CORS, OpenCV, NumPy, dan Pillow dengan pola
                terpisah <code>route → service → algorithm</code> agar mudah
                diuji secara terisolasi.
              </p>
            </div>
          </div>
        </section>

        <section className="studio-panel rounded-2xl p-6 lg:col-span-5">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <ShieldCheck className="h-5 w-5 text-[#45F5C0]" />
            Batasan &amp; Prinsip Kejujuran Metrik
          </div>
          <ul className="mt-4 space-y-3 text-xs leading-relaxed text-[#A1A1B2]">
            <li>
              • Pemilihan algoritma dilakukan secara manual oleh pengguna; tidak
              ada satu metode yang optimal untuk semua karakteristik citra.
            </li>
            <li>
              • Metrik segmentasi (IoU, Dice, Pixel Accuracy) hanya valid ketika
              ground-truth mask dengan dimensi sejajar tersedia.
            </li>
            <li>
              • Metrik kualitas enhancement (MSE, PSNR, SSIM) memerlukan citra
              referensi yang sesuai.
            </li>
            <li>
              • Rasio kompresi dan saving percentage wajib dihitung dari ukuran
              byte berkas keluaran aktual.
            </li>
            <li>
              • Proyek merupakan prototipe akademik dengan validasi batas
              ukuran, format, dan keamanan berkas upload.
            </li>
          </ul>

          <div className="mt-6 border-t border-white/8 pt-4">
            <Link
              href="/learning"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#45F5C0] hover:underline"
            >
              Mulai jelajahi Learning Center
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>
      </div>
    </PageContainer>
  );
}
