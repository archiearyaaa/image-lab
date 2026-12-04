import React from "react";
import { PageContainer, PageHeader } from "@/components/layout/PageContainer";
import { HistoryView } from "@/components/processing/HistoryView";

export const metadata = {
  title: "Processing History",
  description:
    "Riwayat metadata eksperimen IMAGE LAB: modul, algoritma, parameter, ukuran file, dan waktu pemrosesan.",
};

export default function HistoryPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="PROCESSING HISTORY · OPTIONAL SQLITE METADATA"
        title="Riwayat Pemrosesan Citra"
        description="Menampilkan catatan metadata eksperimen dari endpoint GET /api/history. Hanya menyimpan metadata proses dan identifier aman tanpa blob gambar besar."
        accent="indigo"
      />
      <HistoryView />
    </PageContainer>
  );
}
