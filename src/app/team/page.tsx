import React from "react";
import Image from "next/image";
import { Users } from "lucide-react";
import { PageContainer, PageHeader } from "@/components/layout/PageContainer";

export const metadata = {
  title: "Development Team",
  description:
    "Profil Kelompok 7 pengembang IMAGE LAB: Archie Arya Manggala, Muhammad Kalam Sabili, dan Satria Agus Darma.",
};

interface TeamMember {
  slot: string;
  name: string;
  nim: string;
  photo: string;
  role: string;
  moduleFocus: string;
  responsibilities: string[];
  accent: string;
  badgeColor: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    slot: "Anggota 1",
    name: "Archie Arya Manggala",
    nim: "1062336",
    photo: "/team/archie-arya-manggala-1062336.jpg",
    role: "Image Segmentation & Morphology",
    moduleFocus:
      "Otsu, Adaptive Thresholding, HSV, GrabCut, K-Means, Erosion, Dilation, Opening, Closing",
    responsibilities: [
      "Implementasi algoritma segmentasi & operasi morfologi pada mask di backend Flask",
      "Validasi ruang warna HSV, block size ganjil, ROI GrabCut, dan evaluasi IoU/Dice/Pixel Accuracy",
      "Pengembangan Segmentation Studio serta materi modul terkait",
    ],
    accent: "border-[#6819F5]/50 hover:border-[#6819F5]",
    badgeColor: "border-[#6819F5]/50 bg-[#6819F5]/20 text-[#C4A6FF]",
  },
  {
    slot: "Anggota 2",
    name: "Muhammad Kalam Sabili",
    nim: "1062351",
    photo: "/team/muhammad-kalam-sabili-1062351.jpg",
    role: "Image Enhancement",
    moduleFocus:
      "Gamma Correction, CLAHE (LAB), Median Filter, Gaussian Filter, Unsharp Masking",
    responsibilities: [
      "Implementasi filter spasial dan koreksi pencahayaan di backend OpenCV",
      "Perhitungan distribusi histogram dan metrik MSE, PSNR, serta SSIM berbasis referensi",
      "Pengembangan visualisasi before/after & histogram chart di Enhancement Studio",
    ],
    accent: "border-[#45F5C0]/45 hover:border-[#45F5C0]",
    badgeColor: "border-[#45F5C0]/45 bg-[#45F5C0]/15 text-[#45F5C0]",
  },
  {
    slot: "Anggota 3",
    name: "Satria Agus Darma",
    nim: "1062357",
    photo: "/team/satria-agus-darma-1062357.jpg",
    role: "Image Compression",
    moduleFocus:
      "JPEG (DCT), PNG (DEFLATE), WebP Codec, Saving Percentage & Compression Ratio",
    responsibilities: [
      "Implementasi encoder JPEG, PNG, dan WebP dengan validasi quality & format",
      "Pengukuran ukuran byte aktual, compression ratio, saving percentage, dan PSNR/SSIM lossy",
      "Pengembangan kontrol codec, preview ukuran file, dan verifikasi unduhan berkas",
    ],
    accent: "border-[#8B4DFF]/45 hover:border-[#8B4DFF]",
    badgeColor: "border-[#8B4DFF]/45 bg-[#8B4DFF]/20 text-[#D4BFFF]",
  },
];

export default function TeamPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="DEVELOPMENT TEAM · KELOMPOK 7"
        title="Tim Pengembang IMAGE LAB"
        description="Kolaborasi Kelompok 7 pada pengembangan platform pembelajaran dan workspace praktik Pengolahan Citra Digital."
        accent="mint"
      />

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {TEAM_MEMBERS.map((member) => (
          <article
            key={member.nim}
            className={`studio-panel studio-panel-hover flex flex-col overflow-hidden rounded-2xl border ${member.accent}`}
          >
            {/* Portrait Frame */}
            <div className="relative aspect-[4/4.4] w-full overflow-hidden border-b border-white/8 bg-[#121216]">
              <Image
                src={member.photo}
                alt={`Foto ${member.name} (${member.nim})`}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#131318] via-[#131318]/65 to-transparent"
              />
              <div className="absolute left-4 top-4 flex items-center gap-2">
                <span className="rounded-full border border-white/15 bg-[#101010]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white backdrop-blur">
                  Kelompok 7
                </span>
              </div>
              <div className="absolute bottom-3.5 left-4 right-4 flex items-end justify-between gap-2">
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider backdrop-blur ${member.badgeColor}`}
                >
                  {member.slot}
                </span>
                <span className="rounded-md border border-white/12 bg-[#101010]/85 px-2.5 py-1 font-mono text-xs font-semibold text-[#45F5C0] backdrop-blur">
                  NIM {member.nim}
                </span>
              </div>
            </div>

            {/* Member Details */}
            <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-white">
                  {member.name}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#45F5C0]">
                  {member.role}
                </p>
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#A1A1B2]">
                  {member.moduleFocus}
                </p>

                <ul className="mt-4 space-y-2 border-t border-white/8 pt-4 text-xs leading-relaxed text-[#D8D8E4]">
                  {member.responsibilities.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#45F5C0]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="studio-panel mt-8 rounded-2xl p-6">
        <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
          <Users className="h-5 w-5 text-[#A77BFF]" />
          Tanggung Jawab Bersama Kelompok 7
        </div>
        <p className="mt-2 text-sm leading-relaxed text-[#A1A1B2]">
          Seluruh anggota berkolaborasi pada integrasi kontrak REST API
          Next.js–Flask, penyelarasan UI/UX, kurasi dataset uji &amp; ground
          truth, pengujian fungsional/keamanan upload, penyusunan dokumentasi
          laporan, presentasi PPT, dan demonstrasi video akhir.
        </p>
      </section>
    </PageContainer>
  );
}
