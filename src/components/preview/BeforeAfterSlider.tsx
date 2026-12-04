"use client";

import React, { useRef, useState } from "react";
import { Columns2, SlidersHorizontal } from "lucide-react";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeAlt?: string;
  afterAlt?: string;
  previewNotice?: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  beforeLabel = "Original",
  afterLabel = "Processed",
  beforeAlt = "Citra sebelum pemrosesan",
  afterAlt = "Citra sesudah pemrosesan",
  previewNotice,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState<number>(50);
  const [viewMode, setViewMode] = useState<"split" | "side-by-side">("split");
  const containerRef = useRef<HTMLDivElement | null>(null);

  const updateFromPointer = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, raw));
    setPosition(Math.round(clamped * 10) / 10);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode("split")}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              viewMode === "split"
                ? "border-[#6819F5] bg-[#6819F5]/20 text-white"
                : "border-white/10 bg-white/[0.03] text-[#A1A1B2] hover:text-white"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Split Slider
          </button>
          <button
            type="button"
            onClick={() => setViewMode("side-by-side")}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              viewMode === "side-by-side"
                ? "border-[#6819F5] bg-[#6819F5]/20 text-white"
                : "border-white/10 bg-white/[0.03] text-[#A1A1B2] hover:text-white"
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" />
            Side-by-Side
          </button>
        </div>

        {previewNotice ? (
          <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-2.5 py-1 font-mono text-[11px] text-amber-200">
            {previewNotice}
          </span>
        ) : null}
      </div>

      {viewMode === "split" ? (
        <div className="space-y-3">
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              updateFromPointer(e.clientX);
            }}
            onPointerMove={(e) => {
              if (e.buttons === 1) {
                updateFromPointer(e.clientX);
              }
            }}
            className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-xl border border-white/12 bg-pixel-checker cursor-ew-resize"
          >
            {/* After layer (full canvas underneath) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={afterSrc}
              alt={afterAlt}
              draggable={false}
              className="absolute inset-0 h-full w-full object-contain"
            />

            {/* Before layer (clipped on right) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={beforeSrc}
                alt={beforeAlt}
                draggable={false}
                className="h-full w-full object-contain"
              />
            </div>

            {/* Vertical optical divider */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-[2px] bg-gradient-to-b from-[#6819F5] via-[#45F5C0] to-[#6819F5] shadow-[0_0_16px_rgba(69,245,192,0.6)]"
              style={{ left: `calc(${position}% - 1px)` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#45F5C0] bg-[#101010]/90 font-mono text-[10px] font-bold text-[#45F5C0] shadow-lg">
                ↔
              </div>
            </div>

            {/* Corner Labels */}
            <span className="pointer-events-none absolute left-3 top-3 rounded-md border border-white/15 bg-[#101010]/85 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-white backdrop-blur">
              {beforeLabel}
            </span>
            <span className="pointer-events-none absolute right-3 top-3 rounded-md border border-[#45F5C0]/40 bg-[#101010]/85 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#45F5C0] backdrop-blur">
              {afterLabel}
            </span>
          </div>

          {/* Accessible Slider Control */}
          <div className="flex items-center gap-3 rounded-lg border border-white/8 bg-[#121216] px-3.5 py-2">
            <label
              htmlFor="before-after-range"
              className="font-mono text-[11px] uppercase tracking-wider text-[#A1A1B2]"
            >
              Split {Math.round(position)}%
            </label>
            <input
              id="before-after-range"
              type="range"
              min={0}
              max={100}
              step={1}
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              aria-label="Geser perbandingan sebelum dan sesudah pemrosesan"
              className="cv-slider flex-1"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <figure className="overflow-hidden rounded-xl border border-white/10 bg-pixel-checker">
            <figcaption className="border-b border-white/8 bg-[#131318] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-[#A1A1B2]">
              {beforeLabel}
            </figcaption>
            <div className="aspect-[4/3] w-full p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={beforeSrc}
                alt={beforeAlt}
                className="h-full w-full object-contain"
              />
            </div>
          </figure>
          <figure className="overflow-hidden rounded-xl border border-[#45F5C0]/30 bg-pixel-checker">
            <figcaption className="border-b border-white/8 bg-[#131318] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-[#45F5C0]">
              {afterLabel}
            </figcaption>
            <div className="aspect-[4/3] w-full p-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={afterSrc}
                alt={afterAlt}
                className="h-full w-full object-contain"
              />
            </div>
          </figure>
        </div>
      )}
    </div>
  );
}
