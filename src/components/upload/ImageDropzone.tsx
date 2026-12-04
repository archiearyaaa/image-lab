"use client";

import React, { useId, useRef, useState } from "react";
import { ImagePlus, Trash2, UploadCloud, AlertTriangle } from "lucide-react";
import { UPLOAD_CONSTRAINTS } from "@/lib/config";
import { formatBytes, formatDimensions } from "@/lib/format";

export interface SelectedImageMeta {
  file: File;
  previewUrl: string;
  width?: number;
  height?: number;
}

interface ImageDropzoneProps {
  label: string;
  helperText?: string;
  selected: SelectedImageMeta | null;
  onSelect: (meta: SelectedImageMeta | null) => void;
  compact?: boolean;
  optionalTag?: string;
}

export function ImageDropzone({
  label,
  helperText = `Format didukung: ${UPLOAD_CONSTRAINTS.acceptedExtensionsLabel} · Maks ${UPLOAD_CONSTRAINTS.maxSizeLabel}`,
  selected,
  onSelect,
  compact = false,
  optionalTag,
}: ImageDropzoneProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);

  const validateAndLoad = (file: File) => {
    setValidationError(null);

    const allowedTypes = UPLOAD_CONSTRAINTS.acceptedMimeTypes as readonly string[];
    const lowerName = file.name.toLowerCase();
    const hasValidExt =
      lowerName.endsWith(".png") ||
      lowerName.endsWith(".jpg") ||
      lowerName.endsWith(".jpeg") ||
      lowerName.endsWith(".webp");

    if (!allowedTypes.includes(file.type) && !hasValidExt) {
      setValidationError(
        `Format berkas "${file.name}" tidak didukung. Gunakan PNG, JPG/JPEG, atau WebP.`
      );
      return;
    }

    if (file.size === 0) {
      setValidationError("Berkas kosong (0 byte). Pilih citra yang valid.");
      return;
    }

    if (file.size > UPLOAD_CONSTRAINTS.maxSizeBytes) {
      setValidationError(
        `Ukuran berkas (${formatBytes(file.size)}) melebihi batas pratinjau ${UPLOAD_CONSTRAINTS.maxSizeLabel}.`
      );
      return;
    }

    if (selected?.previewUrl) {
      URL.revokeObjectURL(selected.previewUrl);
    }

    const previewUrl = URL.createObjectURL(file);
    const probe = new window.Image();
    probe.onload = () => {
      onSelect({
        file,
        previewUrl,
        width: probe.naturalWidth,
        height: probe.naturalHeight,
      });
    };
    probe.onerror = () => {
      URL.revokeObjectURL(previewUrl);
      setValidationError("Berkas tidak dapat didekode sebagai citra valid.");
    };
    probe.src = previewUrl;
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      validateAndLoad(file);
    }
    event.target.value = "";
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      validateAndLoad(file);
    }
  };

  const handleClear = () => {
    if (selected?.previewUrl) {
      URL.revokeObjectURL(selected.previewUrl);
    }
    setValidationError(null);
    onSelect(null);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="text-xs font-semibold uppercase tracking-[0.12em] text-[#D8D8E4]"
        >
          {label}
        </label>
        {optionalTag ? (
          <span className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-[#A1A1B2]">
            {optionalTag}
          </span>
        ) : null}
      </div>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={UPLOAD_CONSTRAINTS.acceptAttribute}
        onChange={handleFileChange}
        className="sr-only"
      />

      {!selected ? (
        <div
          role="button"
          tabIndex={0}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          aria-label={`Unggah ${label}`}
          className={`group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed text-center transition-all ${
            compact ? "px-4 py-5" : "px-5 py-8"
          } ${
            isDragging
              ? "border-[#45F5C0] bg-[#45F5C0]/10"
              : "border-white/15 bg-[#121216] hover:border-[#6819F5]/70 hover:bg-[#17171E]"
          }`}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#1B1B24] text-[#45F5C0] transition-transform group-hover:scale-105">
            {compact ? (
              <ImagePlus className="h-5 w-5" />
            ) : (
              <UploadCloud className="h-5 w-5" />
            )}
          </div>
          <p className="mt-3 text-sm font-medium text-white">
            Tarik &amp; lepas citra atau{" "}
            <span className="text-[#45F5C0] underline decoration-[#45F5C0]/40 underline-offset-4">
              pilih berkas
            </span>
          </p>
          <p className="mt-1 font-mono text-[11px] text-[#6E6E80]">
            {helperText}
          </p>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-[#14141A] p-3">
          <div className="flex min-w-0 items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selected.previewUrl}
              alt={`Pratinjau ${selected.file.name}`}
              className="h-14 w-14 shrink-0 rounded-lg border border-white/10 bg-black object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">
                {selected.file.name}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#A1A1B2]">
                {formatBytes(selected.file.size)} ·{" "}
                {formatDimensions(selected.width, selected.height)}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="rounded-lg border border-white/12 bg-white/5 px-2.5 py-1.5 text-xs font-medium text-[#D8D8E4] transition-colors hover:border-[#6819F5] hover:text-white"
            >
              Ganti
            </button>
            <button
              type="button"
              onClick={handleClear}
              aria-label={`Hapus ${selected.file.name}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-white/5 text-[#A1A1B2] transition-colors hover:border-rose-500/60 hover:text-rose-300"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {validationError ? (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200"
        >
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
          <span>{validationError}</span>
        </div>
      ) : null}
    </div>
  );
}
