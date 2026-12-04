import React from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { PageContainer, PageHeader } from "@/components/layout/PageContainer";
import { CompressionWorkspace } from "@/components/processing/CompressionWorkspace";

export const metadata = {
  title: "Image Compression Workspace",
  description:
    "Workspace interaktif Image Compression: optimasi ukuran berkas JPEG, PNG, dan WebP berdasarkan byte aktual.",
};

export default function CompressionPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="WORKSPACE 03 · IMAGE COMPRESSION"
        title="Image Compression Studio"
        description="Bandingkan format lossy dan lossless (JPEG, PNG, WebP), kendalikan faktor kualitas, dan pantau penghematan ukuran file aktual beserta distorsi visualnya."
        accent="indigo"
        actions={
          <Link
            href="/learning/compression"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#15151A] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-[#45F5C0] hover:text-[#45F5C0]"
          >
            <BookOpen className="h-4 w-4 text-[#45F5C0]" />
            Pelajari Teori Compression
          </Link>
        }
      />
      <CompressionWorkspace />
    </PageContainer>
  );
}
