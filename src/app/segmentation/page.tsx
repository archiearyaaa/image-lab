import React from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { PageContainer, PageHeader } from "@/components/layout/PageContainer";
import { SegmentationWorkspace } from "@/components/processing/SegmentationWorkspace";

export const metadata = {
  title: "Image Segmentation Workspace",
  description:
    "Workspace interaktif Image Segmentation & Morphology: Otsu, Adaptive Thresholding, HSV Color Segmentation, GrabCut, dan K-Means.",
};

export default function SegmentationPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="WORKSPACE 01 · SEGMENTATION & MORPHOLOGY"
        title="Image Segmentation Studio"
        description="Unggah citra untuk memisahkan objek foreground dengan metode thresholding, warna HSV, atau GrabCut, lalu sempurnakan mask menggunakan operasi morfologi."
        accent="indigo"
        actions={
          <Link
            href="/learning/segmentation"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#15151A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#45F5C0] hover:text-[#45F5C0]"
          >
            <BookOpen className="h-4 w-4 text-[#45F5C0]" />
            Pelajari Teori Segmentation
          </Link>
        }
      />
      <SegmentationWorkspace />
    </PageContainer>
  );
}
