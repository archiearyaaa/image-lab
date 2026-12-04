"use client";

import React, { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { checkBackendHealth } from "@/services/api";

type HealthState = "checking" | "online" | "offline";

export function BackendStatusBadge() {
  const [state, setState] = useState<HealthState>("checking");
  const [detail, setDetail] = useState<string>("Memeriksa koneksi Flask API...");

  const verifyHealth = useCallback(async () => {
    setState("checking");
    try {
      const res = await checkBackendHealth();
      if (res.success || res.status === "ok" || res.status === "healthy") {
        setState("online");
        setDetail(res.message || "Flask API aktif dan siap memproses citra");
      } else {
        setState("offline");
        setDetail("Respons health check tidak normal");
      }
    } catch {
      setState("offline");
      setDetail("Flask backend belum aktif — mode Preview UI tersedia");
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void verifyHealth();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [verifyHealth]);

  const badgeStyle =
    state === "online"
      ? "border-[#45F5C0]/40 bg-[#45F5C0]/10 text-[#45F5C0]"
      : state === "checking"
        ? "border-white/15 bg-white/5 text-[#A1A1B2]"
        : "border-amber-400/35 bg-amber-400/10 text-amber-300";

  const dotColor =
    state === "online"
      ? "bg-[#45F5C0]"
      : state === "checking"
        ? "bg-[#A1A1B2]"
        : "bg-amber-400";

  const label =
    state === "online"
      ? "API Online"
      : state === "checking"
        ? "Checking API"
        : "API Offline";

  return (
    <button
      type="button"
      onClick={() => void verifyHealth()}
      title={`${detail} (Klik untuk cek ulang)`}
      aria-label={`Status koneksi backend: ${label}. Klik untuk memeriksa ulang.`}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-mono tracking-tight transition-colors hover:border-white/30 ${badgeStyle}`}
    >
      <span
        className={`h-2 w-2 rounded-full ${dotColor} ${
          state === "online" ? "animate-pulse-soft" : ""
        }`}
      />
      <span>{label}</span>
      <RefreshCw
        className={`h-3 w-3 opacity-75 ${state === "checking" ? "animate-spin" : ""}`}
      />
    </button>
  );
}
