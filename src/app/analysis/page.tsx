import React from "react";
import { PageContainer, PageHeader } from "@/components/layout/PageContainer";
import { AnalysisDashboard } from "@/components/processing/AnalysisDashboard";

export const metadata = {
  title: "Analysis & Results",
  description:
    "Ringkasan hasil eksperimen aktual, grafik performa pemrosesan, dan evaluasi metrik berbasis ground truth/referensi.",
};

export default function AnalysisPage() {
  return (
    <PageContainer>
      <PageHeader
        eyebrow="ANALYSIS & RESULTS"
        title="Evaluasi & Perbandingan Hasil Aktual"
        description="Pantau metadata pemrosesan, metrik validasi berbasis referensi, serta uji pasangan prediksi vs ground truth langsung ke endpoint evaluasi Flask."
        accent="mint"
      />
      <AnalysisDashboard />
    </PageContainer>
  );
}
