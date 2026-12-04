import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "IMAGE LAB — Digital Image Processing Studio",
    template: "%s | IMAGE LAB",
  },
  description:
    "Platform web interaktif pembelajaran dan praktik Pengolahan Citra Digital: Image Segmentation, Image Enhancement, Image Compression, dan Evaluasi Metrik.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-[#101010] text-[#F5F5F7]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-[#6819F5] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Lewati ke konten utama
        </a>
        <Navbar />
        <main id="main-content" className="relative flex-1 bg-optical-grid">
          {/* Ambient radial optical illumination */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
          >
            <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-[#6819F5]/14 blur-[130px]" />
            <div className="absolute -right-40 bottom-0 h-[380px] w-[380px] rounded-full bg-[#45F5C0]/10 blur-[130px]" />
          </div>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
