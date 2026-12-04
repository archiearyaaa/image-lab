import React from "react";
import { Download } from "lucide-react";
import type { ApiMetadata } from "@/types/api";
import { formatBytes, formatDimensions } from "@/lib/format";

interface MetadataPanelProps {
  metadata: ApiMetadata | null;
  downloadUrl?: string | null;
  downloadFilename?: string;
  isPreviewSample?: boolean;
}

export function MetadataPanel({
  metadata,
  downloadUrl,
  downloadFilename = "image-lab-result.png",
  isPreviewSample = false,
}: MetadataPanelProps) {
  if (!metadata) return null;

  const entries = Object.entries(metadata.parameters ?? {});

  return (
    <div className="rounded-xl border border-white/10 bg-[#131318] p-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-3">
        <div>
          <h3 className="text-sm font-semibold text-white">
            Metadata Proses &amp; Parameter
          </h3>
          <p className="mt-0.5 font-mono text-[11px] text-[#A1A1B2]">
            {isPreviewSample
              ? "Contoh parameter UI — bukan keluaran backend aktual"
              : "Data metadata dari backend Flask"}
          </p>
        </div>

        {downloadUrl && !isPreviewSample ? (
          <a
            href={downloadUrl}
            download={downloadFilename}
            className="inline-flex items-center gap-2 rounded-lg bg-[#45F5C0] px-3.5 py-2 text-xs font-semibold text-[#101010] transition-colors hover:bg-[#85F9D6]"
          >
            <Download className="h-4 w-4" />
            Unduh Hasil
          </a>
        ) : (
          <button
            type="button"
            disabled
            title="Unduhan tersedia setelah pemrosesan aktual di backend Flask"
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-medium text-[#6E6E80]"
          >
            <Download className="h-4 w-4" />
            Unduh Hasil (Butuh API)
          </button>
        )}
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
        <div className="rounded-lg bg-white/[0.02] p-2.5">
          <dt className="font-mono text-[10px] uppercase text-[#6E6E80]">Modul</dt>
          <dd className="mt-1 font-medium capitalize text-white">
            {metadata.module}
          </dd>
        </div>
        <div className="rounded-lg bg-white/[0.02] p-2.5">
          <dt className="font-mono text-[10px] uppercase text-[#6E6E80]">Metode</dt>
          <dd className="mt-1 font-medium uppercase text-[#45F5C0]">
            {metadata.algorithm}
          </dd>
        </div>
        <div className="rounded-lg bg-white/[0.02] p-2.5">
          <dt className="font-mono text-[10px] uppercase text-[#6E6E80]">Dimensi</dt>
          <dd className="mt-1 font-mono text-white">
            {formatDimensions(metadata.output_width, metadata.output_height)}
          </dd>
        </div>
        <div className="rounded-lg bg-white/[0.02] p-2.5">
          <dt className="font-mono text-[10px] uppercase text-[#6E6E80]">Ukuran / Waktu</dt>
          <dd className="mt-1 font-mono text-white">
            {metadata.output_size_bytes !== undefined
              ? formatBytes(metadata.output_size_bytes)
              : "—"}
            {metadata.processing_time_ms !== undefined
              ? ` · ${metadata.processing_time_ms} ms`
              : ""}
          </dd>
        </div>
      </dl>

      {entries.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {entries.map(([key, value]) => (
            <span
              key={key}
              className="rounded-md border border-white/8 bg-[#191922] px-2.5 py-1 font-mono text-[11px] text-[#C5C5D2]"
            >
              <span className="text-[#6E6E80]">{key}:</span>{" "}
              {value === null ? "null" : String(value)}
            </span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
