import axios, { AxiosError } from "axios";
import { API_BASE_URL } from "@/lib/config";
import type {
  ApiProcessResponse,
  CompressionMetrics,
  CompressionParams,
  EnhancementMetrics,
  EnhancementParams,
  HealthResponse,
  HistoryResponse,
  NormalizedApiError,
  SegmentationMetrics,
  SegmentationParams,
} from "@/types/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
});

export function normalizeApiError(error: unknown): NormalizedApiError {
  if (axios.isAxiosError(error)) {
    const axiosErr = error as AxiosError<{ message?: string; error?: string }>;
    if (axiosErr.code === "ECONNABORTED") {
      return {
        message: "Waktu permintaan ke backend habis (timeout). Coba ukuran citra lebih kecil.",
        code: "TIMEOUT",
      };
    }
    if (!axiosErr.response) {
      return {
        message: `Backend Flask belum terjangkau di ${API_BASE_URL}. Pastikan server backend aktif atau gunakan Mode Preview UI untuk meninjau antarmuka.`,
        code: "NETWORK_OFFLINE",
      };
    }
    const status = axiosErr.response.status;
    const serverMessage =
      axiosErr.response.data?.message || axiosErr.response.data?.error;
    if (status >= 400 && status < 500) {
      return {
        message: serverMessage || "Parameter atau berkas upload tidak valid.",
        code: "VALIDATION_ERROR",
        status,
      };
    }
    return {
      message: serverMessage || "Terjadi kesalahan internal pada server Flask.",
      code: "SERVER_ERROR",
      status,
    };
  }
  return {
    message: "Terjadi kesalahan yang tidak terduga saat memproses permintaan.",
    code: "UNKNOWN",
  };
}

export async function checkBackendHealth(): Promise<HealthResponse> {
  const response = await apiClient.get<HealthResponse>("/health", {
    timeout: 4500,
  });
  return response.data;
}

function appendParamsToFormData(
  formData: FormData,
  params: Record<string, unknown>
): void {
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      formData.append(key, String(value));
    }
  });
}

export async function processSegmentation(
  imageFile: File,
  params: SegmentationParams,
  groundTruthFile?: File | null
): Promise<ApiProcessResponse<SegmentationMetrics>> {
  const formData = new FormData();
  formData.append("image", imageFile);
  if (groundTruthFile) {
    formData.append("ground_truth", groundTruthFile);
  }
  appendParamsToFormData(formData, params as unknown as Record<string, unknown>);
  const response = await apiClient.post<ApiProcessResponse<SegmentationMetrics>>(
    "/segmentation/process",
    formData
  );
  return response.data;
}

export async function evaluateSegmentation(
  predictionFile: File,
  groundTruthFile: File
): Promise<ApiProcessResponse<SegmentationMetrics>> {
  const formData = new FormData();
  formData.append("prediction", predictionFile);
  formData.append("ground_truth", groundTruthFile);
  const response = await apiClient.post<ApiProcessResponse<SegmentationMetrics>>(
    "/segmentation/evaluate",
    formData
  );
  return response.data;
}

export async function processEnhancement(
  imageFile: File,
  params: EnhancementParams,
  referenceFile?: File | null
): Promise<ApiProcessResponse<EnhancementMetrics>> {
  const formData = new FormData();
  formData.append("image", imageFile);
  if (referenceFile) {
    formData.append("reference", referenceFile);
  }
  appendParamsToFormData(formData, params as unknown as Record<string, unknown>);
  const response = await apiClient.post<ApiProcessResponse<EnhancementMetrics>>(
    "/enhancement/process",
    formData
  );
  return response.data;
}

export async function evaluateEnhancement(
  processedFile: File,
  referenceFile: File
): Promise<ApiProcessResponse<EnhancementMetrics>> {
  const formData = new FormData();
  formData.append("processed", processedFile);
  formData.append("reference", referenceFile);
  const response = await apiClient.post<ApiProcessResponse<EnhancementMetrics>>(
    "/enhancement/evaluate",
    formData
  );
  return response.data;
}

export async function processCompression(
  imageFile: File,
  params: CompressionParams
): Promise<ApiProcessResponse<CompressionMetrics>> {
  const formData = new FormData();
  formData.append("image", imageFile);
  appendParamsToFormData(formData, params as unknown as Record<string, unknown>);
  const response = await apiClient.post<ApiProcessResponse<CompressionMetrics>>(
    "/compression/process",
    formData
  );
  return response.data;
}

export async function evaluateCompression(
  originalFile: File,
  compressedFile: File
): Promise<ApiProcessResponse<CompressionMetrics>> {
  const formData = new FormData();
  formData.append("original", originalFile);
  formData.append("compressed", compressedFile);
  const response = await apiClient.post<ApiProcessResponse<CompressionMetrics>>(
    "/compression/evaluate",
    formData
  );
  return response.data;
}

export async function fetchProcessingHistory(): Promise<HistoryResponse> {
  const response = await apiClient.get<HistoryResponse>("/history", {
    timeout: 6000,
  });
  return response.data;
}

export function resolveResultAssetUrl(pathOrUrl: string | undefined): string | null {
  if (!pathOrUrl) return null;
  if (
    pathOrUrl.startsWith("http://") ||
    pathOrUrl.startsWith("https://") ||
    pathOrUrl.startsWith("data:") ||
    pathOrUrl.startsWith("blob:")
  ) {
    return pathOrUrl;
  }
  const origin = API_BASE_URL.replace(/\/api$/, "");
  const normalizedPath = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${origin}${normalizedPath}`;
}
