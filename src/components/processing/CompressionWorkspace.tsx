"use client";

import React, { useState } from "react";
import { Eye, Play, RotateCcw } from "lucide-react";
import { WorkspaceShell } from "@/components/processing/WorkspaceShell";
import {
  ImageDropzone,
  type SelectedImageMeta,
} from "@/components/upload/ImageDropzone";
import { BeforeAfterSlider } from "@/components/preview/BeforeAfterSlider";
import { MetadataPanel } from "@/components/processing/MetadataPanel";
import { MetricTile } from "@/components/ui/MetricTile";
import { StatusBanner } from "@/components/ui/StatusBanner";
import {
  normalizeApiError,
  processCompression,
  resolveResultAssetUrl,
} from "@/services/api";
import { formatBytes, formatMetricValue } from "@/lib/format";
import { saveSessionRun } from "@/lib/sessionRuns";
import { UI_PREVIEW_SAMPLES } from "@/lib/uiPreviewSamples";
import type {
  ApiProcessResponse,
  CompressionFormat,
  CompressionMetrics,
  CompressionParams,
  ProcessingStatus,
} from "@/types/api";

const FORMATS: {
  id: CompressionFormat;
  label: string;
  mode: string;
  hint: string;
}[] = [
  {
    id: "jpeg",
    label: "JPEG (.jpg)",
    mode: "Lossy · DCT",
    hint: "Efisien untuk foto alami; tidak mendukung transparansi",
  },
  {
    id: "png",
    label: "PNG (.png)",
    mode: "Lossless · DEFLATE",
    hint: "Kualitas identik 100% dan mendukung alpha channel",
  },
  {
    id: "webp",
    label: "WebP (.webp)",
    mode: "Lossy / Lossless",
    hint: "Codec web modern dengan rasio kompresi tinggi",
  },
];

const DEFAULT_PARAMS: CompressionParams = {
  format: "jpeg",
  quality: 80,
  png_compression: 6,
  webp_lossless: false,
};

export function CompressionWorkspace() {
  const [image, setImage] = useState<SelectedImageMeta | null>(null);
  const [params, setParams] = useState<CompressionParams>(DEFAULT_PARAMS);
  const [status, setStatus] = useState<ProcessingStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] =
    useState<ApiProcessResponse<CompressionMetrics> | null>(null);
  const [previewSampleActive, setPreviewSampleActive] = useState(false);

  const handleRunProcess = async () => {
    if (!image) {
      setStatus("error");
      setErrorMessage("Unggah citra input terlebih dahulu sebelum mengompres.");
      return;
    }

    setPreviewSampleActive(false);
    setStatus("loading");
    setErrorMessage(null);

    try {
      const response = await processCompression(image.file, params);
      setResult(response);
      setStatus("success");
      saveSessionRun("compression", response);
    } catch (err) {
      const normalized = normalizeApiError(err);
      setStatus("error");
      setErrorMessage(normalized.message);
    }
  };

  const handleEnablePreviewSample = () => {
    setErrorMessage(null);
    setStatus("idle");
    setResult(null);
    setPreviewSampleActive(true);
  };

  const handleReset = () => {
    setParams(DEFAULT_PARAMS);
    setResult(null);
    setPreviewSampleActive(false);
    setStatus("idle");
    setErrorMessage(null);
  };

  const beforeSrc = previewSampleActive
    ? UI_PREVIEW_SAMPLES.compression.original
    : image?.previewUrl ?? null;

  const afterSrc = previewSampleActive
    ? UI_PREVIEW_SAMPLES.compression.processed
    : resolveResultAssetUrl(result?.result_url);

  const metrics = result?.metrics;

  const controls = (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-white/8 pb-3">
        <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
          Konfigurasi Kompresi
        </h2>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 text-xs text-[#A1A1B2] transition-colors hover:text-[#45F5C0]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      <ImageDropzone
        label="Citra Input"
        selected={image}
        onSelect={(meta) => {
          setImage(meta);
          setPreviewSampleActive(false);
          setResult(null);
          setStatus("idle");
          setErrorMessage(null);
        }}
      />

      {/* Format Selection */}
      <div className="space-y-2.5">
        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#D8D8E4]">
          Format Codec Tujuan
        </label>
        <div className="grid grid-cols-1 gap-2">
          {FORMATS.map((fmt) => {
            const active = params.format === fmt.id;
            return (
              <button
                key={fmt.id}
                type="button"
                onClick={() =>
                  setParams((prev) => ({ ...prev, format: fmt.id }))
                }
                className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                  active
                    ? "border-[#6819F5] bg-[#6819F5]/20 text-white"
                    : "border-white/10 bg-[#121216] text-[#A1A1B2] hover:border-white/25 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold">{fmt.label}</span>
                  <span className="font-mono text-[10px] text-[#45F5C0]">
                    {fmt.mode}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] opacity-75">{fmt.hint}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Format-specific Controls */}
      <div className="space-y-3 rounded-xl border border-white/10 bg-[#121216] p-4">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[#45F5C0]">
          Kontrol Codec {params.format.toUpperCase()}
        </p>

        {params.format === "webp" ? (
          <label className="flex cursor-pointer items-center justify-between rounded-lg border border-white/8 bg-[#181820] px-3 py-2 text-xs text-[#D8D8E4]">
            <span>Mode Lossless WebP</span>
            <input
              type="checkbox"
              checked={Boolean(params.webp_lossless)}
              onChange={(e) =>
                setParams((p) => ({ ...p, webp_lossless: e.target.checked }))
              }
              className="h-4 w-4 accent-[#45F5C0]"
            />
          </label>
        ) : null}

        {params.format === "jpeg" ||
        (params.format === "webp" && !params.webp_lossless) ? (
          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="quality-slider" className="text-[#D8D8E4]">
                Quality Factor
              </label>
              <span className="font-mono text-[#45F5C0]">{params.quality}</span>
            </div>
            <input
              id="quality-slider"
              type="range"
              min={1}
              max={100}
              step={1}
              value={params.quality}
              onChange={(e) =>
                setParams((p) => ({ ...p, quality: Number(e.target.value) }))
              }
              className="cv-slider mt-2"
            />
            <p className="mt-1.5 text-[11px] text-[#6E6E80]">
              Nilai lebih rendah menghasilkan ukuran lebih kecil dengan artefak kompresi lebih tinggi.
            </p>
          </div>
        ) : null}

        {params.format === "png" ? (
          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="png-level" className="text-[#D8D8E4]">
                DEFLATE Effort Level (0–9)
              </label>
              <span className="font-mono text-[#45F5C0]">
                {params.png_compression}
              </span>
            </div>
            <input
              id="png-level"
              type="range"
              min={0}
              max={9}
              step={1}
              value={params.png_compression}
              onChange={(e) =>
                setParams((p) => ({
                  ...p,
                  png_compression: Number(e.target.value),
                }))
              }
              className="cv-slider mt-2"
            />
            <p className="mt-1.5 text-[11px] text-[#6E6E80]">
              PNG bersifat lossless; level hanya memengaruhi kecepatan vs efisiensi ukuran.
            </p>
          </div>
        ) : null}
      </div>

      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          onClick={() => void handleRunProcess()}
          disabled={status === "loading"}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#6819F5] px-4 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(104,25,245,0.4)] transition-all hover:bg-[#7A35FF] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Play className="h-4 w-4" />
          {status === "loading" ? "Mengompres di Flask..." : "Jalankan Kompresi"}
        </button>

        <button
          type="button"
          onClick={handleEnablePreviewSample}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#D8D8E4] transition-colors hover:border-[#45F5C0]/60 hover:text-[#45F5C0]"
        >
          <Eye className="h-3.5 w-3.5" />
          Tampilkan Preview UI Contoh (Non-API)
        </button>
      </div>
    </div>
  );

  const viewport = (
    <div className="space-y-5">
      {status === "loading" ? (
        <StatusBanner
          variant="loading"
          title="Menjalankan proses kompresi..."
          description={`Mengkodekan citra ke format ${params.format.toUpperCase()} melalui Flask API.`}
        />
      ) : null}

      {status === "error" && errorMessage ? (
        <StatusBanner
          variant="error"
          title="Gagal Memproses di Backend API"
          description={errorMessage}
          action={
            <button
              type="button"
              onClick={handleEnablePreviewSample}
              className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/15"
            >
              Lihat Preview UI
            </button>
          }
        />
      ) : null}

      {status === "success" && result ? (
        <StatusBanner
          variant="success"
          title="Kompresi Selesai (Flask Backend)"
          description={result.message || "Berkas hasil kompresi siap diperiksa dan diunduh."}
        />
      ) : null}

      {previewSampleActive ? (
        <StatusBanner
          variant="info"
          title="Mode Preview UI Aktif (Ilustrasi)"
          description="Menampilkan ilustrasi perbandingan visual UI. Ukuran file, saving percentage, dan PSNR tidak dikarang dan baru terisi setelah kompresi aktual di Flask."
        />
      ) : null}

      <div className="studio-panel rounded-2xl p-5">
        <div className="mb-4 border-b border-white/8 pb-3">
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
            Perbandingan Visual Input vs Terkompresi
          </h2>
          <p className="text-xs text-[#A1A1B2]">
            Periksa artefak blok atau blur pada detail halus sebelum mengunduh file hasil.
          </p>
        </div>

        {beforeSrc && afterSrc ? (
          <BeforeAfterSlider
            beforeSrc={beforeSrc}
            afterSrc={afterSrc}
            beforeLabel="Input Asli"
            afterLabel={
              previewSampleActive
                ? `Preview ${params.format.toUpperCase()}`
                : `${params.format.toUpperCase()} Output`
            }
            previewNotice={
              previewSampleActive ? "Simulasi Preview UI" : undefined
            }
          />
        ) : beforeSrc ? (
          <div className="space-y-3">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-pixel-checker">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={beforeSrc}
                alt="Pratinjau citra input kompresi"
                className="h-full w-full object-contain"
              />
              <span className="absolute left-3 top-3 rounded-md border border-white/15 bg-[#101010]/85 px-2.5 py-1 font-mono text-[11px] text-white">
                INPUT: {image ? formatBytes(image.file.size) : "—"}
              </span>
            </div>
            <p className="text-xs text-[#A1A1B2]">
              Klik <strong>Jalankan Kompresi</strong> untuk menghitung ukuran file aktual dari Flask backend.
            </p>
          </div>
        ) : (
          <div className="flex aspect-[16/9] flex-col items-center justify-center rounded-xl border border-dashed border-white/12 bg-[#121216] p-8 text-center">
            <p className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
              Belum Ada Citra Dipilih
            </p>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#A1A1B2]">
              Unggah citra di panel kiri untuk menguji rasio kompresi JPEG, PNG,
              atau WebP secara terukur.
            </p>
          </div>
        )}
      </div>

      {/* Actual Byte Size & Quality Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricTile
          label="Ukuran Sebelum"
          value={
            metrics?.input_size_bytes !== undefined
              ? formatBytes(metrics.input_size_bytes)
              : image
                ? formatBytes(image.file.size)
                : "N/A"
          }
          accent="neutral"
          isUnavailable={!metrics && !image}
          hint="Ukuran berkas input aktual (byte)."
        />
        <MetricTile
          label="Ukuran Sesudah"
          value={
            metrics?.output_size_bytes !== undefined
              ? formatBytes(metrics.output_size_bytes)
              : "N/A"
          }
          accent="indigo"
          isUnavailable={metrics?.output_size_bytes === undefined}
          hint="Dihitung dari file aktual yang dihasilkan codec."
        />
        <MetricTile
          label="Saving Percentage"
          value={
            metrics?.saving_percentage !== undefined
              ? formatMetricValue(metrics.saving_percentage, 2, "%")
              : "N/A"
          }
          unit="%"
          accent="mint"
          isUnavailable={metrics?.saving_percentage === undefined}
          hint="Persentase penghematan ukuran (dapat negatif jika PNG > JPEG)."
        />
        <MetricTile
          label="PSNR / Ratio"
          value={
            metrics?.psnr !== null && metrics?.psnr !== undefined
              ? formatMetricValue(metrics.psnr, 2, "dB")
              : metrics?.compression_ratio !== undefined
                ? `${metrics.compression_ratio.toFixed(2)}×`
                : "N/A"
          }
          accent="neutral"
          isUnavailable={!metrics}
          hint={
            metrics?.unavailable_reason ||
            "PSNR mengevaluasi distorsi mode lossy terhadap input."
          }
        />
      </div>

      <MetadataPanel
        metadata={
          result?.metadata ??
          (previewSampleActive
            ? {
                module: "compression",
                algorithm: params.format,
                parameters: {
                  quality: params.quality,
                  png_compression: params.png_compression ?? null,
                  webp_lossless: Boolean(params.webp_lossless),
                },
              }
            : null)
        }
        downloadUrl={afterSrc}
        downloadFilename={`compressed.${params.format === "jpeg" ? "jpg" : params.format}`}
        isPreviewSample={previewSampleActive}
      />
    </div>
  );

  return <WorkspaceShell controls={controls} viewport={viewport} />;
}
