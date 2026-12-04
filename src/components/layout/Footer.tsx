import React from "react";
import Link from "next/link";
import { LogoMark } from "@/components/ui/LogoMark";
import { PRIMARY_NAV_ITEMS, SECONDARY_NAV_ITEMS } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/8 bg-[#0D0D10]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <LogoMark className="h-8 w-8" />
              <span className="font-[family-name:var(--font-display)] text-base font-bold tracking-[0.12em] text-white">
                IMAGE <span className="text-[#45F5C0]">LAB</span>
              </span>
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#A1A1B2]">
              Platform interaktif pembelajaran dan praktik Pengolahan Citra
              Digital untuk eksplorasi Segmentation, Enhancement, Compression,
              serta evaluasi metrik berbasis eksperimen nyata.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-[#6E6E80]">
              <span className="rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-1">
                Next.js + TypeScript
              </span>
              <span className="rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-1">
                Python Flask + OpenCV
              </span>
              <span className="rounded-md border border-white/10 bg-white/[0.02] px-2.5 py-1">
                Onyx / Indigo / Mint
              </span>
            </div>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6E80]">
              Modul & Workspace
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {PRIMARY_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#A1A1B2] transition-colors hover:text-[#45F5C0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#6E6E80]">
              Informasi Proyek
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {SECONDARY_NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#A1A1B2] transition-colors hover:text-[#45F5C0]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/learning"
                  className="text-[#A1A1B2] transition-colors hover:text-[#45F5C0]"
                >
                  Learning Center
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/8 pt-6 text-xs text-[#6E6E80] sm:flex-row sm:items-center">
          <p>IMAGE LAB — Digital Image Processing Learning &amp; Practice Platform.</p>
          <p className="font-mono">
            Client–Server Architecture · REST API Contract Ready
          </p>
        </div>
      </div>
    </footer>
  );
}
