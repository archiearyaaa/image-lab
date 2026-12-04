import React from "react";

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function PageContainer({ children, className = "" }: PageContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 ${className}`}
    >
      {children}
    </div>
  );
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  accent?: "indigo" | "mint";
  actions?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  accent = "indigo",
  actions,
}: PageHeaderProps) {
  const pillColor =
    accent === "mint"
      ? "border-[#45F5C0]/35 bg-[#45F5C0]/10 text-[#45F5C0]"
      : "border-[#6819F5]/45 bg-[#6819F5]/15 text-[#A77BFF]";

  return (
    <div className="mb-8 flex flex-col justify-between gap-5 border-b border-white/8 pb-7 lg:flex-row lg:items-end">
      <div className="max-w-3xl">
        <span
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] ${pillColor}`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />
          {eyebrow}
        </span>
        <h1 className="mt-3.5 font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
          {title}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1B2] sm:text-base">
          {description}
        </p>
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap gap-3">{actions}</div> : null}
    </div>
  );
}
