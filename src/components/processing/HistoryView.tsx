"use client";

import React, { useCallback, useEffect, useState } from "react";
import { History as HistoryIcon, RefreshCw } from "lucide-react";
import { StatusBanner } from "@/components/ui/StatusBanner";
import { fetchProcessingHistory, normalizeApiError } from "@/services/api";
import { formatBytes, safeJsonParse } from "@/lib/format";
import { getSessionRuns, type SessionExperimentRecord } from "@/lib/sessionRuns";
import type { HistoryItem, ModuleType, ProcessingStatus } from "@/types/api";

export function HistoryView() {
  const [status, setStatus] = useState<ProcessingStatus>("loading");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [items, setItems] = useState<HistoryItem[]>([]);
  const [sessionFallback, setSessionFallback] = useState<
    SessionExperimentRecord[]
  >([]);
  const [filterModule, setFilterModule] = useState<"all" | ModuleType>("all");

  const loadHistory = useCallback(async () => {
    setStatus("loading");
    setErrorMessage(null);
    setSessionFallback(getSessionRuns());

    try {
      const response = await fetchProcessingHistory();
      setItems(response.items ?? []);
      setStatus("success");
    } catch (err) {
      const normalized = normalizeApiError(err);
      setStatus("error");
      setErrorMessage(normalized.message);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadHistory();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadHistory]);

  const filteredItems =
    filterModule === "all"
      ? items
      : items.filter((item) => item.module === filterModule);

  const filteredSession =
    filterModule === "all"
      ? sessionFallback
      : sessionFallback.filter((item) => item.module === filterModule);

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(["all", "segmentation", "enhancement", "compression"] as const).map(
            (mod) => (
              <button
                key={mod}
                type="button"
                onClick={() => setFilterModule(mod)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-medium capitalize transition-colors ${
                  filterModule === mod
                    ? "border-[#6819F5] bg-[#6819F5]/20 text-white"
                    : "border-white/10 bg-[#15151A] text-[#A1A1B2] hover:text-white"
                }`}
              >
                {mod === "all" ? "Semua Modul" : mod}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          onClick={() => void loadHistory()}
          className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#15151A] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:border-[#45F5C0] hover:text-[#45F5C0]"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${status === "loading" ? "animate-spin" : ""}`}
          />
          Muat Ulang dari API
        </button>
      </div>

      {/* Status */}
      {status === "loading" ? (
        <StatusBanner
          variant="loading"
          title="Mengambil riwayat pemrosesan..."
          description="Menghubungi endpoint GET /api/history pada Flask backend."
        />
      ) : null}

      {status === "error" && errorMessage ? (
        <StatusBanner
          variant="info"
          title="Riwayat Server Flask Belum Tersedia"
          description={`${errorMessage} Fitur history bersifat opsional (SQLite metadata). Jika ada proses berhasil pada sesi browser ini, ringkasannya ditampilkan di bawah.`}
        />
      ) : null}

      {/* Backend History Table */}
      {status === "success" ? (
        filteredItems.length === 0 ? (
          <div className="studio-panel rounded-2xl p-10 text-center">
            <HistoryIcon className="mx-auto h-9 w-9 text-[#6E6E80]" />
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-lg font-semibold text-white">
              Belum Ada Catatan Riwayat di Database
            </h2>
            <p className="mt-1.5 text-xs text-[#A1A1B2]">
              Jalankan proses pada Segmentation, Enhancement, atau Compression
              untuk mulai mencatat metadata ke SQLite.
            </p>
          </div>
        ) : (
          <div className="studio-panel overflow-hidden rounded-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-white/8 bg-[#121216] font-mono text-[11px] uppercase text-[#6E6E80]">
                  <tr>
                    <th className="px-4 py-3">Waktu</th>
                    <th className="px-4 py-3">Modul</th>
                    <th className="px-4 py-3">Algoritma</th>
                    <th className="px-4 py-3">Parameter</th>
                    <th className="px-4 py-3">Input → Output</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/6">
                  {filteredItems.map((row) => {
                    const paramsObj = safeJsonParse<Record<string, unknown>>(
                      row.parameters_json,
                      {}
                    );
                    return (
                      <tr key={row.id} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-3 font-mono text-[#A1A1B2]">
                          {new Date(row.created_at).toLocaleString("id-ID")}
                        </td>
                        <td className="px-4 py-3 font-medium capitalize text-white">
                          {row.module}
                        </td>
                        <td className="px-4 py-3 font-mono text-[#45F5C0]">
                          {row.algorithm}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-[#C5C5D2]">
                          {Object.entries(paramsObj)
                            .map(([k, v]) => `${k}=${String(v)}`)
                            .join(", ") || "—"}
                        </td>
                        <td className="px-4 py-3 font-mono text-[#D8D8E4]">
                          {formatBytes(row.input_size)} →{" "}
                          {formatBytes(row.output_size)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : null}

      {/* Session Runs Backup View when API is offline */}
      {status === "error" && filteredSession.length > 0 ? (
        <div className="studio-panel overflow-hidden rounded-2xl">
          <div className="border-b border-white/8 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-white">
              Riwayat Sesi Browser Saat Ini
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/8 bg-[#121216] font-mono text-[11px] uppercase text-[#6E6E80]">
                <tr>
                  <th className="px-4 py-3">Waktu</th>
                  <th className="px-4 py-3">Modul</th>
                  <th className="px-4 py-3">Algoritma</th>
                  <th className="px-4 py-3">Ukuran Output</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/6">
                {filteredSession.map((item) => (
                  <tr key={item.id} className="hover:bg-white/[0.02]">
                    <td className="px-4 py-3 font-mono text-[#A1A1B2]">
                      {new Date(item.timestamp).toLocaleString("id-ID")}
                    </td>
                    <td className="px-4 py-3 font-medium capitalize text-white">
                      {item.module}
                    </td>
                    <td className="px-4 py-3 font-mono text-[#45F5C0]">
                      {item.response.metadata.algorithm}
                    </td>
                    <td className="px-4 py-3 font-mono text-[#D8D8E4]">
                      {formatBytes(item.response.metadata.output_size_bytes)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </div>
  );
}
