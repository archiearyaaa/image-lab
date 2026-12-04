"use client";

import React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { HistogramBin } from "@/types/api";

interface HistogramChartProps {
  data: HistogramBin[];
  title?: string;
  isPreviewSample?: boolean;
}

export function HistogramChart({
  data,
  title = "Distribusi Intensitas Piksel (0–255)",
  isPreviewSample = false,
}: HistogramChartProps) {
  if (!data || data.length === 0) {
    return (
      <div className="flex h-56 items-center justify-center rounded-xl border border-white/8 bg-[#121216] p-6 text-center">
        <p className="text-xs text-[#6E6E80]">
          Data histogram akan tampil setelah pemrosesan citra menghasilkan
          distribusi intensitas dari backend.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-white/10 bg-[#131318] p-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          <p className="mt-0.5 text-xs text-[#A1A1B2]">
            Perbandingan sebaran intensitas sebelum vs sesudah pemrosesan
          </p>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-[#A77BFF]">
            <span className="h-2 w-2 rounded-full bg-[#6819F5]" />
            Original
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#45F5C0]">
            <span className="h-2 w-2 rounded-full bg-[#45F5C0]" />
            Processed
          </span>
          {isPreviewSample ? (
            <span className="rounded border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 text-[10px] text-amber-200">
              Preview UI
            </span>
          ) : null}
        </div>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 6, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id="histOrig" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6819F5" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#6819F5" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="histProc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#45F5C0" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#45F5C0" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis
              dataKey="bin"
              stroke="#6E6E80"
              fontSize={11}
              tickLine={false}
            />
            <YAxis stroke="#6E6E80" fontSize={11} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#14141A",
                borderColor: "rgba(255,255,255,0.12)",
                borderRadius: "10px",
                fontSize: "12px",
                color: "#F5F5F7",
              }}
            />
            <Area
              type="monotone"
              dataKey="original"
              name="Original"
              stroke="#8B4DFF"
              strokeWidth={1.8}
              fillOpacity={1}
              fill="url(#histOrig)"
            />
            <Area
              type="monotone"
              dataKey="processed"
              name="Processed"
              stroke="#45F5C0"
              strokeWidth={1.8}
              fillOpacity={1}
              fill="url(#histProc)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
