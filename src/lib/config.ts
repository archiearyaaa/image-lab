export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") ||
  "http://127.0.0.1:5000/api";

export const UPLOAD_CONSTRAINTS = {
  maxSizeBytes: 10 * 1024 * 1024, // 10 MB default client pre-check
  maxSizeLabel: "10 MB",
  acceptedMimeTypes: ["image/png", "image/jpeg", "image/webp"] as const,
  acceptedExtensionsLabel: "PNG, JPG/JPEG, WebP",
  acceptAttribute: "image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp",
};

export const BRAND_COLORS = {
  onyxBlack: "#101010",
  electricIndigo: "#6819F5",
  tropicalMint: "#45F5C0",
} as const;
