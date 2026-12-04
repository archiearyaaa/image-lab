import React from "react";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";

interface StatusBannerProps {
  variant: "loading" | "empty" | "success" | "error" | "info";
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function StatusBanner({
  variant,
  title,
  description,
  action,
}: StatusBannerProps) {
  const styles = {
    loading:
      "border-[#6819F5]/45 bg-[#6819F5]/10 text-white",
    empty:
      "border-white/10 bg-[#15151A]/80 text-[#A1A1B2]",
    success:
      "border-[#45F5C0]/40 bg-[#45F5C0]/10 text-[#E9FFF8]",
    error:
      "border-rose-500/45 bg-rose-500/10 text-rose-100",
    info:
      "border-amber-400/40 bg-amber-400/10 text-amber-100",
  }[variant];

  const Icon = {
    loading: Loader2,
    empty: Info,
    success: CheckCircle2,
    error: AlertCircle,
    info: Info,
  }[variant];

  const iconClass = {
    loading: "text-[#A77BFF] animate-spin",
    empty: "text-[#6E6E80]",
    success: "text-[#45F5C0]",
    error: "text-rose-400",
    info: "text-amber-300",
  }[variant];

  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${styles}`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconClass}`} />
        <div>
          <p className="text-sm font-semibold">{title}</p>
          <p className="mt-0.5 text-xs leading-relaxed opacity-85">
            {description}
          </p>
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
