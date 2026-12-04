export type ModuleType = "segmentation" | "enhancement" | "compression";

export type ProcessingStatus = "idle" | "loading" | "success" | "error";

export interface HealthResponse {
  success: boolean;
  status: string;
  message: string;
  version?: string;
  timestamp?: string;
}

export interface ApiMetadata {
  module: ModuleType;
  algorithm: string;
  parameters: Record<string, string | number | boolean | null>;
  input_filename?: string;
  output_filename?: string;
  input_width?: number;
  input_height?: number;
  output_width?: number;
  output_height?: number;
  channels?: number;
  color_space?: string;
  input_size_bytes?: number;
  output_size_bytes?: number;
  processing_time_ms?: number;
  notes?: string;
}

export interface SegmentationMetrics {
  iou: number | null;
  dice: number | null;
  pixel_accuracy: number | null;
  foreground_ratio?: number | null;
  contour_count?: number | null;
  unavailable_reason?: string | null;
}

export interface EnhancementMetrics {
  mse: number | null;
  psnr: number | null;
  ssim: number | null;
  unavailable_reason?: string | null;
}

export interface CompressionMetrics {
  input_size_bytes: number;
  output_size_bytes: number;
  saving_bytes: number;
  saving_percentage: number;
  compression_ratio: number;
  psnr: number | null;
  ssim: number | null;
  unavailable_reason?: string | null;
}

export interface HistogramBin {
  bin: number;
  original: number;
  processed: number;
  r?: number;
  g?: number;
  b?: number;
}

export interface SegmentationOutputs {
  mask_url?: string;
  extracted_url?: string;
  overlay_url?: string;
  contour_url?: string;
}

export interface ApiProcessResponse<TMetrics = Record<string, unknown> | null> {
  success: boolean;
  message: string;
  result_id?: string;
  result_url?: string;
  outputs?: SegmentationOutputs;
  histogram?: HistogramBin[];
  metadata: ApiMetadata;
  metrics: TMetrics | null;
}

export interface HistoryItem {
  id: number;
  module: ModuleType;
  algorithm: string;
  input_filename: string;
  output_filename: string;
  parameters_json: string;
  metrics_json: string | null;
  input_size: number;
  output_size: number;
  created_at: string;
}

export interface HistoryResponse {
  success: boolean;
  message: string;
  items: HistoryItem[];
}

export interface NormalizedApiError {
  message: string;
  code: "NETWORK_OFFLINE" | "TIMEOUT" | "VALIDATION_ERROR" | "SERVER_ERROR" | "UNKNOWN";
  status?: number;
}

// Parameter contracts for the three modules
export type SegmentationAlgorithm = "otsu" | "adaptive" | "hsv" | "grabcut" | "kmeans";
export type MorphologyOperation = "none" | "erosion" | "dilation" | "opening" | "closing";

export interface SegmentationParams {
  algorithm: SegmentationAlgorithm;
  morphology: MorphologyOperation;
  kernel_size: number;
  iterations: number;
  adaptive_method?: "gaussian" | "mean";
  adaptive_block_size?: number;
  adaptive_c?: number;
  hsv_h_min?: number;
  hsv_h_max?: number;
  hsv_s_min?: number;
  hsv_s_max?: number;
  hsv_v_min?: number;
  hsv_v_max?: number;
  grabcut_x?: number;
  grabcut_y?: number;
  grabcut_width?: number;
  grabcut_height?: number;
  grabcut_iter?: number;
  kmeans_k?: number;
}

export type EnhancementAlgorithm =
  | "gamma"
  | "clahe"
  | "median"
  | "gaussian"
  | "unsharp";

export interface EnhancementParams {
  algorithm: EnhancementAlgorithm;
  gamma?: number;
  clahe_clip_limit?: number;
  clahe_tile_grid?: number;
  kernel_size?: number;
  gaussian_sigma?: number;
  unsharp_amount?: number;
  unsharp_radius?: number;
}

export type CompressionFormat = "jpeg" | "png" | "webp";

export interface CompressionParams {
  format: CompressionFormat;
  quality: number;
  png_compression?: number;
  webp_lossless?: boolean;
}
