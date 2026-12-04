import React from "react";

interface MetricTileProps {
  label: string;
  value: string;
  unit?: string;
  hint: string;
  accent?: "indigo" | "mint" | "neutral";
  isUnavailable?: boolean;
}

export function MetricTile({
  label,
  value,
  unit,
  hint,
  accent = "neutral",
  isUnavailable = false,
}: MetricTileProps) {
  const accentText = isUnavailable
    ? "text-[#6E6E80]"
    : accent === "mint"
      ? "text-[#45F5C0]"
      : accent === "indigo"
        ? "text-[#A77BFF]"
        : "text-white";

  return (
    <div className="rounded-xl border border-white/8 bg-[#141419] p-4 transition-colors hover:border-white/15">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#6E6E80]">
          {label}
        </span>
        {unit && !isUnavailable ? (
          <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-[#A1A1B2]">
            {unit}
          </span>
        ) : null}
      </div>
      <p
        className={`mt-2 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight ${accentText}`}
      >
        {value}
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-[#8E8E9E]">{hint}</p>
    </div>
  );
}
