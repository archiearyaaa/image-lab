import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, FileArchive, ScanSearch, Sparkles } from "lucide-react";
import { PageContainer, PageHeader } from "@/components/layout/PageContainer";
import { LEARNING_MODULES } from "@/lib/learningContent";

export const metadata = {
  title: "Learning Center",
  description:
    "Materi terstruktur Pengolahan Citra Digital: Image Segmentation, Morphology, Image Enhancement, dan Image Compression.",
};

export default function LearningCenterPage() {
  const cards = [
    {
      spec: LEARNING_MODULES.segmentation,
      icon: ScanSearch,
      badge: "5 Topik · 2 Kuis",
      highlights: [
        "Otsu & Adaptive Thresholding",
        "HSV Color Space OpenCV",
        "GrabCut & Operasi Morfologi",
      ],
    },
    {
      spec: LEARNING_MODULES.enhancement,
      icon: Sparkles,
      badge: "5 Topik · 2 Kuis",
      highlights: [
        "Gamma Correction & Histogram",
        "CLAHE pada kanal LAB",
        "Median, Gaussian & Unsharp Masking",
      ],
    },
    {
      spec: LEARNING_MODULES.compression,
      icon: FileArchive,
      badge: "4 Topik · 1 Kuis",
      highlights: [
        "Lossy vs Lossless",
        "JPEG (DCT) & PNG (DEFLATE)",
        "WebP, Compression Ratio & PSNR",
      ],
    },
  ];

  return (
    <PageContainer>
      <PageHeader
        eyebrow="LEARNING CENTER"
        title="Pahami Teori Sebelum Mengatur Parameter"
        description="Pelajari konsep inti, rumus matematis, kelebihan, keterbatasan, dan prasyarat metrik evaluasi dari ketiga modul IMAGE LAB sebelum mencobanya langsung pada workspace."
        accent="mint"
        actions={
          <Link
            href="/segmentation"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#15151A] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#45F5C0]"
          >
            Langsung ke Workspace
            <ArrowRight className="h-4 w-4 text-[#45F5C0]" />
          </Link>
        }
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {cards.map(({ spec, icon: Icon, badge, highlights }) => (
          <article
            key={spec.slug}
            className="studio-panel studio-panel-hover flex flex-col justify-between rounded-2xl p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#1B1B24] text-[#45F5C0]">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#A1A1B2]">
                  {badge}
                </span>
              </div>

              <h2 className="mt-5 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                {spec.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#A1A1B2]">
                {spec.overview}
              </p>

              <ul className="mt-4 space-y-2 border-t border-white/8 pt-4 text-xs text-[#D8D8E4]">
                {highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#45F5C0]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
              <Link
                href={`/learning/${spec.slug}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#6819F5] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#7A35FF]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Baca Materi
              </Link>
              <Link
                href={spec.workspaceHref}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#45F5C0] hover:underline"
              >
                Buka Workspace
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </PageContainer>
  );
}
