"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, CheckCircle2, Play, Trash2 } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ImageDropzone,
  type SelectedImageMeta,
} from "@/components/upload/ImageDropzone";
import { StatusBanner } from "@/components/ui/StatusBanner";
import { MetricTile } from "@/components/ui/MetricTile";
import {
  clearSessionRuns,
  getSessionRuns,
  type SessionExperimentRecord,
} from "@/lib/sessionRuns";
import {
  evaluateCompression,
  evaluateEnhancement,
  evaluateSegmentation,
  normalizeApiError,
} from "@/services/api";
import { formatBytes, formatMetricValue } from "@/lib/format";
import type { ModuleType, ProcessingStatus } from "@/types/api";

export function AnalysisDashboard() {
  const [runs, setRuns] = useState<SessionExperimentRecord[]>([]);
  const [evalModule, setEvalModule] = useState<ModuleType>("segmentation");
  const [primaryFile, setPrimaryFile] = useState<SelectedImageMeta | null>(null);
  const [referenceFile, setReferenceFile] = useState<SelectedImageMeta | null>(
    null
  );
  const [evalStatus, setEvalStatus] = useState<ProcessingStatus>("idle");
  const [evalError, setEvalError] = useState<string | null>(null);
  const [evalMessage, setEvalMessage] = useState<string | null>(null);
  const [evalMetrics, setEvalMetrics] = useState<Record<
    string,
    number | string | null | undefined
  > | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setRuns(getSessionRuns());
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const handleClearRuns = () => {
    clearSessionRuns();
    setRuns([]);
  };

  const handleRunEvaluation = async () => {
    if (!primaryFile || !referenceFile) {
      setEvalStatus("error");
      setEvalError(
        "Unggah kedua citra (hasil & referensi/ground truth) untuk menjalankan endpoint evaluasi."
      );
      return;
    }

    setEvalStatus("loading");
    setEvalError(null);
    setEvalMessage(null);

    try {
      if (evalModule === "segmentation") {
        const res = await evaluateSegmentation(
          primaryFile.file,
          referenceFile.file
        );
        setEvalMetrics(
          (res.metrics as unknown as Record<string, number | string | null>) ??
            null
        );
        setEvalMessage(res.message);
      } else if (evalModule === "enhancement") {
        const res = await evaluateEnhancement(
          primaryFile.file,
          referenceFile.file
        );
        setEvalMetrics(
          (res.metrics as unknown as Record<string, number | string | null>) ??
            null
        );
        setEvalMessage(res.message);
      } else {
        const res = await evaluateCompression(
          referenceFile.file,
          primaryFile.file
        );
        setEvalMetrics(
          (res.metrics as unknown as Record<string, number | string | null>) ??
            null
        );
        setEvalMessage(res.message);
      }
      setEvalStatus("success");
    } catch (err) {
      const normalized = normalizeApiError(err);
      setEvalStatus("error");
      setEvalError(normalized.message);
    }
  };

  const chartData = runs
    .filter((r) => typeof r.response.metadata.processing_time_ms === "number")
    .slice(0, 8)
    .reverse()
    .map((r, idx) => ({
      name: `#${idx + 1} ${r.response.metadata.algorithm}`,
      ms: r.response.metadata.processing_time_ms ?? 0,
    }));

  const primaryLabel =
    evalModule === "segmentation"
      ? "Prediction Mask"
      : evalModule === "enhancement"
        ? "Enhanced Image"
        : "Compressed Image";

  const refLabel =
    evalModule === "segmentation"
      ? "Ground-Truth Mask"
      : evalModule === "enhancement"
        ? "Reference Clean Image"
        : "Original Input Image";

  return (
    <div className="space-y-8">
      {/* Summary Cards from Real Session Runs */}
      <section aria-label="Ringkasan eksperimen sesi aktual">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
              Log Eksperimen Sesi Aktif
            </h2>
            <p className="text-xs text-[#A1A1B2]">
              Hanya menampilkan hasil nyata yang diterima dari Flask API pada sesi browser ini.
            </p>
          </div>
          {runs.length > 0 ? (
            <button
              type="button"
              onClick={handleClearRuns}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-3 py-1.5 text-xs text-[#A1A1B2] transition-colors hover:border-rose-500/50 hover:text-rose-300"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Bersihkan Sesi
            </button>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricTile
            label="Total Proses Aktual"
            value={String(runs.length)}
            accent="mint"
            hint="Jumlah eksekusi sukses dari workspace ke Flask API."
          />
          <MetricTile
            label="Segmentation Runs"
            value={String(runs.filter((r) => r.module === "segmentation").length)}
            accent="indigo"
            hint="Percobaan Otsu, Adaptive, HSV, GrabCut, atau K-Means."
          />
          <MetricTile
            label="Enhancement Runs"
            value={String(runs.filter((r) => r.module === "enhancement").length)}
            accent="mint"
            hint="Percobaan Gamma, CLAHE, Median, Gaussian, atau Unsharp."
          />
          <MetricTile
            label="Compression Runs"
            value={String(runs.filter((r) => r.module === "compression").length)}
            accent="neutral"
            hint="Percobaan JPEG, PNG, atau WebP berbasis ukuran aktual."
          />
        </div>
      </section>

      {/* Real Runs Table + Latency Chart */}
      {runs.length === 0 ? (
        <div className="studio-panel rounded-2xl p-8 text-center">
          <BarChart3 className="mx-auto h-10 w-10 text-[#6819F5]" />
          <h3 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
            Belum Ada Hasil Pemrosesan Backend pada Sesi Ini
          </h3>
          <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#A1A1B2]">
            IMAGE LAB tidak menampilkan grafik atau metrik eksperimen palsu.
            Jalankan pemrosesan pada salah satu workspace ketika server Flask
            aktif untuk merekam metadata dan metrik aktual di sini.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/segmentation"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#6819F5] px-4 py-2 text-xs font-semibold text-white hover:bg-[#7A35FF]"
            >
              Ke Segmentation Studio
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/enhancement"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-white hover:border-[#45F5C0]"
            >
              Ke Enhancement Studio
            </Link>
            <Link
              href="/compression"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-white hover:border-[#45F5C0]"
            >
              Ke Compression Studio
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="studio-panel overflow-hidden rounded-2xl lg:col-span-7">
            <div className="border-b border-white/8 px-5 py-4">
              <h3 className="text-sm font-semibold text-white">
                Tabel Hasil &amp; Parameter Aktual
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-white/8 bg-[#121216] font-mono text-[11px] uppercase text-[#6E6E80]">
                  <tr>
                    <th className="px-4 py-3">Modul</th>
                    <th className="px-4 py-3">Metode</th>
                    <th className="px-4 py-3">Output Size</th>
                    <th className="px-4 py-3">Waktu</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/6">
                  {runs.map((run) => (
                    <tr key={run.id} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-3 font-medium capitalize text-white">
                        {run.module}
                      </td>
                      <td className="px-4 py-3 font-mono text-[#45F5C0]">
                        {run.response.metadata.algorithm}
                      </td>
                      <td className="px-4 py-3 font-mono text-[#D8D8E4]">
                        {formatBytes(run.response.metadata.output_size_bytes)}
                      </td>
                      <td className="px-4 py-3 font-mono text-[#A1A1B2]">
                        {run.response.metadata.processing_time_ms !== undefined
                          ? `${run.response.metadata.processing_time_ms} ms`
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="studio-panel rounded-2xl p-5 lg:col-span-5">
            <h3 className="text-sm font-semibold text-white">
              Waktu Proses Backend (ms)
            </h3>
            <p className="mt-0.5 text-xs text-[#A1A1B2]">
              Berdasarkan field metadata <code>processing_time_ms</code> aktual.
            </p>
            {chartData.length > 0 ? (
              <div className="mt-4 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="rgba(255,255,255,0.06)"
                    />
                    <XAxis dataKey="name" stroke="#6E6E80" fontSize={10} />
                    <YAxis stroke="#6E6E80" fontSize={10} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#14141A",
                        borderColor: "rgba(255,255,255,0.12)",
                        borderRadius: "10px",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="ms" fill="#45F5C0" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <p className="mt-8 text-xs text-[#6E6E80]">
                Belum ada catatan <code>processing_time_ms</code> pada sesi ini.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Standalone Metric Evaluator connected to /evaluate endpoints */}
      <section className="studio-panel rounded-2xl p-6">
        <div className="border-b border-white/8 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#45F5C0]">
            STANDALONE EVALUATION ENDPOINTS
          </span>
          <h2 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-white">
            Uji Metrik Evaluasi Pasangan Citra
          </h2>
          <p className="mt-1 text-xs text-[#A1A1B2]">
            Terhubung ke{" "}
            <code className="font-mono text-[#D8D8E4]">
              /api/{evalModule}/evaluate
            </code>{" "}
            untuk menghitung metrik objektif ketika pasangan citra sejajar tersedia.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {(["segmentation", "enhancement", "compression"] as const).map(
            (mod) => (
              <button
                key={mod}
                type="button"
                onClick={() => {
                  setEvalModule(mod);
                  setEvalMetrics(null);
                  setEvalStatus("idle");
                  setEvalError(null);
                }}
                className={`rounded-xl border px-4 py-2 text-xs font-semibold capitalize transition-colors ${
                  evalModule === mod
                    ? "border-[#6819F5] bg-[#6819F5]/20 text-white"
                    : "border-white/10 bg-[#121216] text-[#A1A1B2] hover:text-white"
                }`}
              >
                {mod}
              </button>
            )
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <ImageDropzone
            label={primaryLabel}
            selected={primaryFile}
            onSelect={setPrimaryFile}
          />
          <ImageDropzone
            label={refLabel}
            selected={referenceFile}
            onSelect={setReferenceFile}
          />
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => void handleRunEvaluation()}
            disabled={evalStatus === "loading"}
            className="inline-flex items-center gap-2 rounded-xl bg-[#45F5C0] px-5 py-2.5 text-xs font-semibold text-[#101010] transition-colors hover:bg-[#85F9D6] disabled:opacity-60"
          >
            <Play className="h-4 w-4" />
            {evalStatus === "loading"
              ? "Menghitung Metrik..."
              : `Hitung Metrik ${evalModule}`}
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {evalStatus === "error" && evalError ? (
            <StatusBanner
              variant="error"
              title="Evaluasi Gagal"
              description={evalError}
            />
          ) : null}

          {evalStatus === "success" && evalMetrics ? (
            <>
              <StatusBanner
                variant="success"
                title="Evaluasi Berhasil"
                description={evalMessage || "Metrik dihitung dari backend Flask."}
              />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {Object.entries(evalMetrics).map(([k, v]) => (
                  <div
                    key={k}
                    className="rounded-xl border border-white/8 bg-[#121216] p-4"
                  >
                    <p className="font-mono text-[11px] uppercase text-[#6E6E80]">
                      {k}
                    </p>
                    <p className="mt-1.5 flex items-center gap-2 font-mono text-lg font-bold text-[#45F5C0]">
                      <CheckCircle2 className="h-4 w-4" />
                      {typeof v === "number"
                        ? formatMetricValue(v, 4)
                        : v === null || v === undefined
                          ? "N/A"
                          : String(v)}
                    </p>
                  </div>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </section>
    </div>
  );
}
