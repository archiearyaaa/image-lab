"use client";

import React, { useState } from "react";
import { Eye, Play, RotateCcw } from "lucide-react";
import { WorkspaceShell } from "@/components/processing/WorkspaceShell";
import {
  ImageDropzone,
  type SelectedImageMeta,
} from "@/components/upload/ImageDropzone";
import { BeforeAfterSlider } from "@/components/preview/BeforeAfterSlider";
import { HistogramChart } from "@/components/processing/HistogramChart";
import { MetadataPanel } from "@/components/processing/MetadataPanel";
import { MetricTile } from "@/components/ui/MetricTile";
import { StatusBanner } from "@/components/ui/StatusBanner";
import {
  normalizeApiError,
  processEnhancement,
  resolveResultAssetUrl,
} from "@/services/api";
import { formatMetricValue } from "@/lib/format";
import { saveSessionRun } from "@/lib/sessionRuns";
import { UI_PREVIEW_SAMPLES } from "@/lib/uiPreviewSamples";
import type {
  ApiProcessResponse,
  EnhancementAlgorithm,
  EnhancementMetrics,
  EnhancementParams,
  ProcessingStatus,
} from "@/types/api";

const METHODS: { id: EnhancementAlgorithm; label: string; hint: string }[] = [
  { id: "gamma", label: "Gamma Correction", hint: "Koreksi kecerahan non-linear" },
  { id: "clahe", label: "CLAHE (LAB)", hint: "Pemerataan kontras adaptif lokal" },
  { id: "median", label: "Median Filter", hint: "Redam salt-and-pepper noise" },
  { id: "gaussian", label: "Gaussian Filter", hint: "Penghalusan & reduksi noise halus" },
  { id: "unsharp", label: "Unsharp Masking", hint: "Penajaman tepi berbasis detail" },
];

const DEFAULT_PARAMS: EnhancementParams = {
  algorithm: "gamma",
  gamma: 0.75,
  clahe_clip_limit: 2.0,
  clahe_tile_grid: 8,
  kernel_size: 5,
  gaussian_sigma: 1.2,
  unsharp_amount: 1.5,
  unsharp_radius: 5,
};

export function EnhancementWorkspace() {
  const [image, setImage] = useState<SelectedImageMeta | null>(null);
  const [reference, setReference] = useState<SelectedImageMeta | null>(null);
  const [params, setParams] = useState<EnhancementParams>(DEFAULT_PARAMS);
  const [status, setStatus] = useState<ProcessingStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] =
    useState<ApiProcessResponse<EnhancementMetrics> | null>(null);
  const [previewSampleActive, setPreviewSampleActive] = useState(false);

  const handleRunProcess = async () => {
    if (!image) {
      setStatus("error");
      setErrorMessage("Unggah citra input terlebih dahulu sebelum memproses.");
      return;
    }

    setPreviewSampleActive(false);
    setStatus("loading");
    setErrorMessage(null);

    try {
      const response = await processEnhancement(
        image.file,
        params,
        reference?.file
      );
      setResult(response);
      setStatus("success");
      saveSessionRun("enhancement", response);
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
    ? UI_PREVIEW_SAMPLES.enhancement.original
    : image?.previewUrl ?? null;

  const afterSrc = previewSampleActive
    ? UI_PREVIEW_SAMPLES.enhancement.processed
    : resolveResultAssetUrl(result?.result_url);

  const histogramData = previewSampleActive
    ? UI_PREVIEW_SAMPLES.enhancement.histogram
    : result?.histogram ?? [];

  const controls = (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-white/8 pb-3">
        <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
          Konfigurasi Enhancement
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

      <ImageDropzone
        label="Citra Referensi Bersih"
        optionalTag="Opsional · MSE/PSNR/SSIM"
        helperText="Citra referensi sejajar untuk metrik kualitas"
        compact
        selected={reference}
        onSelect={setReference}
      />

      {/* Method Selector */}
      <div className="space-y-2.5">
        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#D8D8E4]">
          Metode Peningkatan Citra
        </label>
        <div className="grid grid-cols-1 gap-2">
          {METHODS.map((method) => {
            const active = params.algorithm === method.id;
            return (
              <button
                key={method.id}
                type="button"
                onClick={() =>
                  setParams((prev) => ({ ...prev, algorithm: method.id }))
                }
                className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                  active
                    ? "border-[#45F5C0]/70 bg-[#45F5C0]/12 text-white"
                    : "border-white/10 bg-[#121216] text-[#A1A1B2] hover:border-white/25 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">{method.label}</span>
                  {active ? (
                    <span className="h-2 w-2 rounded-full bg-[#45F5C0]" />
                  ) : null}
                </div>
                <p className="mt-0.5 text-[11px] opacity-75">{method.hint}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Parameters */}
      <div className="space-y-3 rounded-xl border border-white/10 bg-[#121216] p-4">
        <p className="font-mono text-[11px] uppercase tracking-wider text-[#45F5C0]">
          Parameter {params.algorithm.toUpperCase()}
        </p>

        {params.algorithm === "gamma" ? (
          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="gamma-val" className="text-[#D8D8E4]">
                Nilai Gamma (γ)
              </label>
              <span className="font-mono text-[#45F5C0]">
                {params.gamma?.toFixed(2)}
              </span>
            </div>
            <input
              id="gamma-val"
              type="range"
              min={0.2}
              max={3.0}
              step={0.05}
              value={params.gamma}
              onChange={(e) =>
                setParams((p) => ({ ...p, gamma: Number(e.target.value) }))
              }
              className="cv-slider mt-2"
            />
            <p className="mt-1.5 text-[11px] text-[#6E6E80]">
              &lt; 1.0 mencerahkan bayangan · &gt; 1.0 menggelapkan midtone
            </p>
          </div>
        ) : null}

        {params.algorithm === "clahe" ? (
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="clahe-clip" className="text-[#D8D8E4]">
                  Clip Limit
                </label>
                <span className="font-mono text-[#45F5C0]">
                  {params.clahe_clip_limit?.toFixed(1)}
                </span>
              </div>
              <input
                id="clahe-clip"
                type="range"
                min={1.0}
                max={8.0}
                step={0.5}
                value={params.clahe_clip_limit}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    clahe_clip_limit: Number(e.target.value),
                  }))
                }
                className="cv-slider mt-2"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="clahe-tile" className="text-[#D8D8E4]">
                  Tile Grid Size
                </label>
                <span className="font-mono text-[#45F5C0]">
                  {params.clahe_tile_grid} × {params.clahe_tile_grid}
                </span>
              </div>
              <input
                id="clahe-tile"
                type="range"
                min={4}
                max={16}
                step={2}
                value={params.clahe_tile_grid}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    clahe_tile_grid: Number(e.target.value),
                  }))
                }
                className="cv-slider mt-2"
              />
            </div>
          </div>
        ) : null}

        {params.algorithm === "median" ? (
          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="median-kernel" className="text-[#D8D8E4]">
                Kernel Size (Ganjil)
              </label>
              <span className="font-mono text-[#45F5C0]">
                {params.kernel_size} × {params.kernel_size}
              </span>
            </div>
            <input
              id="median-kernel"
              type="range"
              min={3}
              max={15}
              step={2}
              value={params.kernel_size}
              onChange={(e) =>
                setParams((p) => ({ ...p, kernel_size: Number(e.target.value) }))
              }
              className="cv-slider mt-2"
            />
          </div>
        ) : null}

        {params.algorithm === "gaussian" ? (
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="gauss-kernel" className="text-[#D8D8E4]">
                  Kernel Size (Ganjil)
                </label>
                <span className="font-mono text-[#45F5C0]">
                  {params.kernel_size} × {params.kernel_size}
                </span>
              </div>
              <input
                id="gauss-kernel"
                type="range"
                min={3}
                max={15}
                step={2}
                value={params.kernel_size}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    kernel_size: Number(e.target.value),
                  }))
                }
                className="cv-slider mt-2"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="gauss-sigma" className="text-[#D8D8E4]">
                  Sigma (σ)
                </label>
                <span className="font-mono text-[#45F5C0]">
                  {params.gaussian_sigma?.toFixed(1)}
                </span>
              </div>
              <input
                id="gauss-sigma"
                type="range"
                min={0.5}
                max={5.0}
                step={0.1}
                value={params.gaussian_sigma}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    gaussian_sigma: Number(e.target.value),
                  }))
                }
                className="cv-slider mt-2"
              />
            </div>
          </div>
        ) : null}

        {params.algorithm === "unsharp" ? (
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="unsharp-amount" className="text-[#D8D8E4]">
                  Strength (Amount)
                </label>
                <span className="font-mono text-[#45F5C0]">
                  {params.unsharp_amount?.toFixed(1)}
                </span>
              </div>
              <input
                id="unsharp-amount"
                type="range"
                min={0.5}
                max={3.0}
                step={0.1}
                value={params.unsharp_amount}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    unsharp_amount: Number(e.target.value),
                  }))
                }
                className="cv-slider mt-2"
              />
            </div>
            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="unsharp-radius" className="text-[#D8D8E4]">
                  Blur Kernel (Ganjil)
                </label>
                <span className="font-mono text-[#45F5C0]">
                  {params.unsharp_radius} × {params.unsharp_radius}
                </span>
              </div>
              <input
                id="unsharp-radius"
                type="range"
                min={3}
                max={11}
                step={2}
                value={params.unsharp_radius}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    unsharp_radius: Number(e.target.value),
                  }))
                }
                className="cv-slider mt-2"
              />
            </div>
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
          {status === "loading" ? "Memproses di Flask..." : "Jalankan Enhancement"}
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

  const metrics = result?.metrics;

  const viewport = (
    <div className="space-y-5">
      {status === "loading" ? (
        <StatusBanner
          variant="loading"
          title="Menjalankan pemrosesan enhancement..."
          description={`Menerapkan ${params.algorithm} di backend Flask API.`}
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
          title="Enhancement Selesai (Flask Backend)"
          description={result.message || "Citra berhasil ditingkatkan."}
        />
      ) : null}

      {previewSampleActive ? (
        <StatusBanner
          variant="info"
          title="Mode Preview UI Aktif (Ilustrasi)"
          description="Menampilkan ilustrasi perbandingan & contoh grafik histogram untuk meninjau layout UI. Metrik MSE/PSNR/SSIM tetap N/A karena bukan hasil pemrosesan Flask."
        />
      ) : null}

      <div className="studio-panel rounded-2xl p-5">
        <div className="mb-4 border-b border-white/8 pb-3">
          <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
            Perbandingan Before / After
          </h2>
          <p className="text-xs text-[#A1A1B2]">
            Geser garis optik untuk mengevaluasi kontras, detail tepi, dan reduksi noise.
          </p>
        </div>

        {beforeSrc && afterSrc ? (
          <BeforeAfterSlider
            beforeSrc={beforeSrc}
            afterSrc={afterSrc}
            beforeLabel="Before"
            afterLabel={previewSampleActive ? "Preview Enhanced" : "Enhanced"}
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
                alt="Pratinjau citra input enhancement"
                className="h-full w-full object-contain"
              />
              <span className="absolute left-3 top-3 rounded-md border border-white/15 bg-[#101010]/85 px-2.5 py-1 font-mono text-[11px] text-white">
                INPUT SIAP DIPROSES
              </span>
            </div>
            <p className="text-xs text-[#A1A1B2]">
              Klik <strong>Jalankan Enhancement</strong> untuk mengirim ke Flask API.
            </p>
          </div>
        ) : (
          <div className="flex aspect-[16/9] flex-col items-center justify-center rounded-xl border border-dashed border-white/12 bg-[#121216] p-8 text-center">
            <p className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
              Belum Ada Citra Dipilih
            </p>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#A1A1B2]">
              Unggah citra di panel kiri untuk memulai enhancement, atau klik{" "}
              <strong>Tampilkan Preview UI Contoh</strong> untuk melihat perbandingan visual dan histogram.
            </p>
          </div>
        )}
      </div>

      {/* Histogram Chart */}
      <HistogramChart
        data={histogramData}
        isPreviewSample={previewSampleActive}
      />

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricTile
          label="MSE"
          value={formatMetricValue(metrics?.mse, 2)}
          accent="neutral"
          isUnavailable={metrics?.mse === null || metrics?.mse === undefined}
          hint={
            metrics?.unavailable_reason ||
            "Mean Squared Error; membutuhkan citra referensi bersih."
          }
        />
        <MetricTile
          label="PSNR"
          value={formatMetricValue(metrics?.psnr, 2, "dB")}
          unit="dB"
          accent="indigo"
          isUnavailable={metrics?.psnr === null || metrics?.psnr === undefined}
          hint={
            metrics?.unavailable_reason ||
            "Peak Signal-to-Noise Ratio terhadap citra referensi."
          }
        />
        <MetricTile
          label="SSIM"
          value={formatMetricValue(metrics?.ssim, 4)}
          accent="mint"
          isUnavailable={metrics?.ssim === null || metrics?.ssim === undefined}
          hint={
            metrics?.unavailable_reason ||
            "Indeks kemiripan struktural (0–1) terhadap referensi."
          }
        />
      </div>

      <MetadataPanel
        metadata={
          result?.metadata ??
          (previewSampleActive
            ? {
                module: "enhancement",
                algorithm: params.algorithm,
                parameters: {
                  gamma: params.gamma ?? null,
                  clahe_clip_limit: params.clahe_clip_limit ?? null,
                  kernel_size: params.kernel_size ?? null,
                },
              }
            : null)
        }
        downloadUrl={afterSrc}
        downloadFilename={`enhanced-${params.algorithm}.png`}
        isPreviewSample={previewSampleActive}
      />
    </div>
  );

  return <WorkspaceShell controls={controls} viewport={viewport} />;
}
