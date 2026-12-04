import type {
  ApiProcessResponse,
  CompressionMetrics,
  EnhancementMetrics,
  ModuleType,
  SegmentationMetrics,
} from "@/types/api";

export interface SessionExperimentRecord {
  id: string;
  timestamp: string;
  module: ModuleType;
  response: ApiProcessResponse<
    SegmentationMetrics | EnhancementMetrics | CompressionMetrics
  >;
}

const STORAGE_KEY = "image_lab_session_runs_v1";

export function saveSessionRun(
  module: ModuleType,
  response: ApiProcessResponse<
    SegmentationMetrics | EnhancementMetrics | CompressionMetrics
  >
): void {
  if (typeof window === "undefined") return;
  try {
    const existing = getSessionRuns();
    const record: SessionExperimentRecord = {
      id: `${module}-${Date.now()}`,
      timestamp: new Date().toISOString(),
      module,
      response,
    };
    const next = [record, ...existing].slice(0, 20);
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors silently
  }
}

export function getSessionRuns(): SessionExperimentRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SessionExperimentRecord[]) : [];
  } catch {
    return [];
  }
}

export function clearSessionRuns(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}
