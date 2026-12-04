"use client";

import React, { useState } from "react";
import { Play, Eye, Layers, RotateCcw } from "lucide-react";
import { WorkspaceShell } from "@/components/processing/WorkspaceShell";
import {
  ImageDropzone,
  type SelectedImageMeta,
} from "@/components/upload/ImageDropzone";
import { BeforeAfterSlider } from "@/components/preview/BeforeAfterSlider";
import { StatusBanner } from "@/components/ui/StatusBanner";
import { MetricTile } from "@/components/ui/MetricTile";
import { MetadataPanel } from "@/components/processing/MetadataPanel";
import {
  normalizeApiError,
  processSegmentation,
  resolveResultAssetUrl,
} from "@/services/api";
import { formatMetricValue } from "@/lib/format";
import { saveSessionRun } from "@/lib/sessionRuns";
import { UI_PREVIEW_SAMPLES } from "@/lib/uiPreviewSamples";
import type {
  ApiProcessResponse,
  MorphologyOperation,
  ProcessingStatus,
  SegmentationAlgorithm,
  SegmentationMetrics,
  SegmentationParams,
} from "@/types/api";

const ALGORITHMS: { id: SegmentationAlgorithm; label: string; hint: string }[] = [
  { id: "otsu", label: "Otsu Thresholding", hint: "Otomatis dari histogram grayscale" },
  { id: "adaptive", label: "Adaptive Threshold", hint: "Threshold lokal untuk bayangan" },
  { id: "hsv", label: "HSV Color Range", hint: "Segmentasi berbasis warna OpenCV" },
  { id: "grabcut", label: "GrabCut (ROI)", hint: "Ekstraksi foreground berbantuan kotak ROI" },
  { id: "kmeans", label: "K-Means Clustering", hint: "Pengelompokan klaster warna (opsional)" },
];

const MORPH_OPS: { id: MorphologyOperation; label: string }[] = [
  { id: "none", label: "None (Tanpa Morfologi)" },
  { id: "erosion", label: "Erosion" },
  { id: "dilation", label: "Dilation" },
  { id: "opening", label: "Opening (Hapus Noise)" },
  { id: "closing", label: "Closing (Tutup Lubang)" },
];

type OutputViewTab = "mask" | "overlay" | "extracted" | "contour";

const DEFAULT_PARAMS: SegmentationParams = {
  algorithm: "otsu",
  morphology: "opening",
  kernel_size: 3,
  iterations: 1,
  adaptive_method: "gaussian",
  adaptive_block_size: 11,
  adaptive_c: 2,
  hsv_h_min: 35,
  hsv_h_max: 85,
  hsv_s_min: 50,
  hsv_s_max: 255,
  hsv_v_min: 50,
  hsv_v_max: 255,
  grabcut_x: 40,
  grabcut_y: 40,
  grabcut_width: 240,
  grabcut_height: 240,
  grabcut_iter: 3,
  kmeans_k: 3,
};

export function SegmentationWorkspace() {
  const [image, setImage] = useState<SelectedImageMeta | null>(null);
  const [groundTruth, setGroundTruth] = useState<SelectedImageMeta | null>(null);
  const [params, setParams] = useState<SegmentationParams>(DEFAULT_PARAMS);
  const [status, setStatus] = useState<ProcessingStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [result, setResult] =
    useState<ApiProcessResponse<SegmentationMetrics> | null>(null);
  const [previewSampleActive, setPreviewSampleActive] = useState(false);
  const [activeTab, setActiveTab] = useState<OutputViewTab>("overlay");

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
      const response = await processSegmentation(
        image.file,
        params,
        groundTruth?.file
      );
      setResult(response);
      setStatus("success");
      saveSessionRun("segmentation", response);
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

  const getActiveOutputUrl = (): string | null => {
    if (previewSampleActive) {
      if (activeTab === "mask") return UI_PREVIEW_SAMPLES.segmentation.mask;
      return UI_PREVIEW_SAMPLES.segmentation.overlay;
    }
    if (!result) return null;
    const outs = result.outputs;
    if (activeTab === "mask") {
      return resolveResultAssetUrl(outs?.mask_url || result.result_url);
    }
    if (activeTab === "extracted") {
      return resolveResultAssetUrl(outs?.extracted_url || result.result_url);
    }
    if (activeTab === "contour") {
      return resolveResultAssetUrl(outs?.contour_url || outs?.overlay_url || result.result_url);
    }
    return resolveResultAssetUrl(outs?.overlay_url || result.result_url);
  };

  const beforePreviewSrc = previewSampleActive
    ? UI_PREVIEW_SAMPLES.segmentation.original
    : image?.previewUrl ?? null;

  const afterPreviewSrc = getActiveOutputUrl();

  const controls = (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-white/8 pb-3">
        <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
          Konfigurasi Segmentasi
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
        label="Ground-Truth Mask"
        optionalTag="Opsional · Untuk IoU/Dice"
        helperText="Mask biner sejajar untuk evaluasi metrik"
        compact
        selected={groundTruth}
        onSelect={setGroundTruth}
      />

      {/* Algorithm Selector */}
      <div className="space-y-2.5">
        <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#D8D8E4]">
          Algoritma Segmentasi
        </label>
        <div className="grid grid-cols-1 gap-2">
          {ALGORITHMS.map((alg) => {
            const active = params.algorithm === alg.id;
            return (
              <button
                key={alg.id}
                type="button"
                onClick={() =>
                  setParams((prev) => ({ ...prev, algorithm: alg.id }))
                }
                className={`rounded-xl border px-3.5 py-2.5 text-left transition-all ${
                  active
                    ? "border-[#6819F5] bg-[#6819F5]/20 text-white"
                    : "border-white/10 bg-[#121216] text-[#A1A1B2] hover:border-white/25 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">{alg.label}</span>
                  {active ? (
                    <span className="h-2 w-2 rounded-full bg-[#45F5C0]" />
                  ) : null}
                </div>
                <p className="mt-0.5 text-[11px] opacity-75">{alg.hint}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Algorithm-specific Parameters */}
      {params.algorithm === "adaptive" ? (
        <div className="space-y-3 rounded-xl border border-white/10 bg-[#121216] p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#45F5C0]">
            Parameter Adaptive Threshold
          </p>
          <div>
            <label
              htmlFor="adaptive-method"
              className="block text-xs text-[#D8D8E4]"
            >
              Metode Lokal
            </label>
            <select
              id="adaptive-method"
              value={params.adaptive_method}
              onChange={(e) =>
                setParams((prev) => ({
                  ...prev,
                  adaptive_method: e.target.value as "gaussian" | "mean",
                }))
              }
              className="mt-1 w-full rounded-lg border border-white/12 bg-[#181820] px-3 py-2 text-xs text-white"
            >
              <option value="gaussian">Adaptive Gaussian</option>
              <option value="mean">Adaptive Mean</option>
            </select>
          </div>
          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="adaptive-block" className="text-[#D8D8E4]">
                Block Size (Ganjil)
              </label>
              <span className="font-mono text-[#45F5C0]">
                {params.adaptive_block_size} px
              </span>
            </div>
            <input
              id="adaptive-block"
              type="range"
              min={3}
              max={51}
              step={2}
              value={params.adaptive_block_size}
              onChange={(e) =>
                setParams((prev) => ({
                  ...prev,
                  adaptive_block_size: Number(e.target.value),
                }))
              }
              className="cv-slider mt-2"
            />
          </div>
          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="adaptive-c" className="text-[#D8D8E4]">
                Konstanta C
              </label>
              <span className="font-mono text-[#45F5C0]">
                {params.adaptive_c}
              </span>
            </div>
            <input
              id="adaptive-c"
              type="range"
              min={-20}
              max={30}
              step={1}
              value={params.adaptive_c}
              onChange={(e) =>
                setParams((prev) => ({
                  ...prev,
                  adaptive_c: Number(e.target.value),
                }))
              }
              className="cv-slider mt-2"
            />
          </div>
        </div>
      ) : null}

      {params.algorithm === "hsv" ? (
        <div className="space-y-3 rounded-xl border border-white/10 bg-[#121216] p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#45F5C0]">
            Rentang HSV OpenCV (H: 0–179, S/V: 0–255)
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="text-[#A1A1B2]">Hue Min</span>
              <input
                type="number"
                min={0}
                max={179}
                value={params.hsv_h_min}
                onChange={(e) =>
                  setParams((p) => ({ ...p, hsv_h_min: Number(e.target.value) }))
                }
                className="w-full rounded-lg border border-white/12 bg-[#181820] px-2.5 py-1.5 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#A1A1B2]">Hue Max</span>
              <input
                type="number"
                min={0}
                max={179}
                value={params.hsv_h_max}
                onChange={(e) =>
                  setParams((p) => ({ ...p, hsv_h_max: Number(e.target.value) }))
                }
                className="w-full rounded-lg border border-white/12 bg-[#181820] px-2.5 py-1.5 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#A1A1B2]">Sat Min</span>
              <input
                type="number"
                min={0}
                max={255}
                value={params.hsv_s_min}
                onChange={(e) =>
                  setParams((p) => ({ ...p, hsv_s_min: Number(e.target.value) }))
                }
                className="w-full rounded-lg border border-white/12 bg-[#181820] px-2.5 py-1.5 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#A1A1B2]">Sat Max</span>
              <input
                type="number"
                min={0}
                max={255}
                value={params.hsv_s_max}
                onChange={(e) =>
                  setParams((p) => ({ ...p, hsv_s_max: Number(e.target.value) }))
                }
                className="w-full rounded-lg border border-white/12 bg-[#181820] px-2.5 py-1.5 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#A1A1B2]">Val Min</span>
              <input
                type="number"
                min={0}
                max={255}
                value={params.hsv_v_min}
                onChange={(e) =>
                  setParams((p) => ({ ...p, hsv_v_min: Number(e.target.value) }))
                }
                className="w-full rounded-lg border border-white/12 bg-[#181820] px-2.5 py-1.5 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#A1A1B2]">Val Max</span>
              <input
                type="number"
                min={0}
                max={255}
                value={params.hsv_v_max}
                onChange={(e) =>
                  setParams((p) => ({ ...p, hsv_v_max: Number(e.target.value) }))
                }
                className="w-full rounded-lg border border-white/12 bg-[#181820] px-2.5 py-1.5 font-mono text-white"
              />
            </label>
          </div>
        </div>
      ) : null}

      {params.algorithm === "grabcut" ? (
        <div className="space-y-3 rounded-xl border border-white/10 bg-[#121216] p-4">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#45F5C0]">
            Inisialisasi ROI GrabCut (px)
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="text-[#A1A1B2]">ROI X</span>
              <input
                type="number"
                min={0}
                value={params.grabcut_x}
                onChange={(e) =>
                  setParams((p) => ({ ...p, grabcut_x: Number(e.target.value) }))
                }
                className="w-full rounded-lg border border-white/12 bg-[#181820] px-2.5 py-1.5 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#A1A1B2]">ROI Y</span>
              <input
                type="number"
                min={0}
                value={params.grabcut_y}
                onChange={(e) =>
                  setParams((p) => ({ ...p, grabcut_y: Number(e.target.value) }))
                }
                className="w-full rounded-lg border border-white/12 bg-[#181820] px-2.5 py-1.5 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#A1A1B2]">Width</span>
              <input
                type="number"
                min={10}
                value={params.grabcut_width}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    grabcut_width: Number(e.target.value),
                  }))
                }
                className="w-full rounded-lg border border-white/12 bg-[#181820] px-2.5 py-1.5 font-mono text-white"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#A1A1B2]">Height</span>
              <input
                type="number"
                min={10}
                value={params.grabcut_height}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    grabcut_height: Number(e.target.value),
                  }))
                }
                className="w-full rounded-lg border border-white/12 bg-[#181820] px-2.5 py-1.5 font-mono text-white"
              />
            </label>
          </div>
          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="grabcut-iter" className="text-[#D8D8E4]">
                Iterasi GMM
              </label>
              <span className="font-mono text-[#45F5C0]">
                {params.grabcut_iter}
              </span>
            </div>
            <input
              id="grabcut-iter"
              type="range"
              min={1}
              max={10}
              step={1}
              value={params.grabcut_iter}
              onChange={(e) =>
                setParams((p) => ({ ...p, grabcut_iter: Number(e.target.value) }))
              }
              className="cv-slider mt-2"
            />
          </div>
        </div>
      ) : null}

      {params.algorithm === "kmeans" ? (
        <div className="space-y-2 rounded-xl border border-white/10 bg-[#121216] p-4">
          <div className="flex justify-between text-xs">
            <label htmlFor="kmeans-k" className="text-[#D8D8E4]">
              Jumlah Klaster (K)
            </label>
            <span className="font-mono text-[#45F5C0]">{params.kmeans_k}</span>
          </div>
          <input
            id="kmeans-k"
            type="range"
            min={2}
            max={6}
            step={1}
            value={params.kmeans_k}
            onChange={(e) =>
              setParams((p) => ({ ...p, kmeans_k: Number(e.target.value) }))
            }
            className="cv-slider"
          />
        </div>
      ) : null}

      {/* Morphology Post-Processing */}
      <div className="space-y-3 rounded-xl border border-white/10 bg-[#121216] p-4">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-[#A77BFF]" />
          <label
            htmlFor="morph-select"
            className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D8D8E4]"
          >
            Morphology pada Mask
          </label>
        </div>

        <select
          id="morph-select"
          value={params.morphology}
          onChange={(e) =>
            setParams((p) => ({
              ...p,
              morphology: e.target.value as MorphologyOperation,
            }))
          }
          className="w-full rounded-lg border border-white/12 bg-[#181820] px-3 py-2 text-xs text-white"
        >
          {MORPH_OPS.map((op) => (
            <option key={op.id} value={op.id}>
              {op.label}
            </option>
          ))}
        </select>

        {params.morphology !== "none" ? (
          <div className="space-y-3 pt-1">
            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="morph-kernel" className="text-[#D8D8E4]">
                  Kernel Size (Ganjil)
                </label>
                <span className="font-mono text-[#45F5C0]">
                  {params.kernel_size} × {params.kernel_size}
                </span>
              </div>
              <input
                id="morph-kernel"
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
                className="cv-slider mt-1.5"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs">
                <label htmlFor="morph-iter" className="text-[#D8D8E4]">
                  Iterasi
                </label>
                <span className="font-mono text-[#45F5C0]">
                  {params.iterations}×
                </span>
              </div>
              <input
                id="morph-iter"
                type="range"
                min={1}
                max={5}
                step={1}
                value={params.iterations}
                onChange={(e) =>
                  setParams((p) => ({
                    ...p,
                    iterations: Number(e.target.value),
                  }))
                }
                className="cv-slider mt-1.5"
              />
            </div>
          </div>
        ) : null}
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5 pt-1">
        <button
          type="button"
          onClick={() => void handleRunProcess()}
          disabled={status === "loading"}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#6819F5] px-4 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(104,25,245,0.4)] transition-all hover:bg-[#7A35FF] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Play className="h-4 w-4" />
          {status === "loading" ? "Memproses di Flask..." : "Jalankan Segmentasi"}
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
      {/* Status Feedback */}
      {status === "loading" ? (
        <StatusBanner
          variant="loading"
          title="Menjalankan pipeline segmentasi..."
          description={`Mengirim citra dan parameter ${params.algorithm} + morphology (${params.morphology}) ke Flask API.`}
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
          title="Segmentasi Selesai (Flask Backend)"
          description={result.message || "Mask dan visualisasi hasil berhasil dibuat."}
        />
      ) : null}

      {previewSampleActive ? (
        <StatusBanner
          variant="info"
          title="Mode Preview UI Aktif (Ilustrasi)"
          description="Menampilkan ilustrasi SVG statis untuk pengujian slider perbandingan & tata letak UI. Angka metrik tetap tidak diisi karena belum diproses oleh Flask OpenCV."
        />
      ) : null}

      {/* Output Comparison Viewport */}
      <div className="studio-panel rounded-2xl p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-3">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
              Viewport Perbandingan &amp; Layer Output
            </h2>
            <p className="text-xs text-[#A1A1B2]">
              Inspeksi Binary Mask, Extracted Object, Overlay, atau Kontur.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "overlay", label: "Overlay" },
                { id: "mask", label: "Binary Mask" },
                { id: "extracted", label: "Extracted" },
                { id: "contour", label: "Contour" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  activeTab === tab.id
                    ? "border-[#45F5C0]/60 bg-[#45F5C0]/15 text-[#45F5C0]"
                    : "border-white/10 bg-white/[0.02] text-[#A1A1B2] hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {beforePreviewSrc && afterPreviewSrc ? (
          <BeforeAfterSlider
            beforeSrc={beforePreviewSrc}
            afterSrc={afterPreviewSrc}
            beforeLabel="Input Asli"
            afterLabel={
              previewSampleActive
                ? `Preview (${activeTab})`
                : `Hasil ${activeTab}`
            }
            previewNotice={
              previewSampleActive ? "Simulasi Preview UI" : undefined
            }
          />
        ) : beforePreviewSrc ? (
          <div className="space-y-3">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-pixel-checker">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={beforePreviewSrc}
                alt="Pratinjau citra input segmentasi"
                className="h-full w-full object-contain"
              />
              <span className="absolute left-3 top-3 rounded-md border border-white/15 bg-[#101010]/85 px-2.5 py-1 font-mono text-[11px] text-white">
                INPUT SIAP DIPROSES
              </span>
            </div>
            <p className="text-xs text-[#A1A1B2]">
              Klik <strong>Jalankan Segmentasi</strong> untuk mengirim ke Flask
              API atau gunakan <strong>Tampilkan Preview UI Contoh</strong>.
            </p>
          </div>
        ) : (
          <div className="flex aspect-[16/9] flex-col items-center justify-center rounded-xl border border-dashed border-white/12 bg-[#121216] p-8 text-center">
            <p className="font-[family-name:var(--font-display)] text-base font-semibold text-white">
              Belum Ada Citra Dipilih
            </p>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#A1A1B2]">
              Unggah citra di panel kiri untuk memulai segmentasi, atau muat
              ilustrasi Preview UI untuk melihat komponen slider before/after.
            </p>
          </div>
        )}
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricTile
          label="IoU (Jaccard)"
          value={formatMetricValue(metrics?.iou, 4)}
          accent="mint"
          isUnavailable={metrics?.iou === null || metrics?.iou === undefined}
          hint={
            metrics?.unavailable_reason ||
            "Memerlukan ground-truth mask sejajar untuk dihitung."
          }
        />
        <MetricTile
          label="Dice Coefficient"
          value={formatMetricValue(metrics?.dice, 4)}
          accent="indigo"
          isUnavailable={metrics?.dice === null || metrics?.dice === undefined}
          hint={
            metrics?.unavailable_reason ||
            "Mengukur overlap 2×|A∩B| / (|A|+|B|) dengan ground truth."
          }
        />
        <MetricTile
          label="Pixel Accuracy"
          value={
            metrics?.pixel_accuracy !== null && metrics?.pixel_accuracy !== undefined
              ? formatMetricValue(metrics.pixel_accuracy * 100, 2, "%")
              : "N/A"
          }
          accent="neutral"
          isUnavailable={
            metrics?.pixel_accuracy === null ||
            metrics?.pixel_accuracy === undefined
          }
          hint={
            metrics?.unavailable_reason ||
            "Persentase piksel cocok terhadap ground-truth mask."
          }
        />
      </div>

      <MetadataPanel
        metadata={
          result?.metadata ??
          (previewSampleActive
            ? {
                module: "segmentation",
                algorithm: params.algorithm,
                parameters: {
                  morphology: params.morphology,
                  kernel_size: params.kernel_size,
                  iterations: params.iterations,
                },
              }
            : null)
        }
        downloadUrl={afterPreviewSrc}
        downloadFilename={`segmentation-${params.algorithm}.png`}
        isPreviewSample={previewSampleActive}
      />
    </div>
  );

  return <WorkspaceShell controls={controls} viewport={viewport} />;
}
