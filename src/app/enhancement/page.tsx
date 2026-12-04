import React from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { PageContainer, PageHeader } from "@/components/layout/PageContainer";
import { EnhancementWorkspace } from "@/components/processing/EnhancementWorkspace";

export const metadata = {
  title: "Image Enhancement Workspace",
  description:
    "Workspace interaktif Image Enhancement: Gamma Correction, CLAHE, Median Filter, Gaussian Filter, dan Unsharp Masking.",
};

export default function EnhancementPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="WORKSPACE 02 · IMAGE ENHANCEMENT"
        title="Image Enhancement Studio"
        description="Perbaiki kontras, pencahayaan, derau, dan ketajaman citra menggunakan metode spasial maupun adaptif, lalu amati perubahan histogram secara langsung."
        accent="mint"
        actions={
          <Link
            href="/learning/enhancement"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#15151A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#45F5C0] hover:text-[#45F5C0]"
          >
            <BookOpen className="h-4 w-4 text-[#45F5C0]" />
            Pelajari Teori Enhancement
          </Link>
        }
      />
      <EnhancementWorkspace />
    </PageContainer>
  );
}
