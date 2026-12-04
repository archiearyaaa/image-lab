import type { HistogramBin } from "@/types/api";

// Synthetic SVG illustrations strictly for UI component previewing when Flask backend is offline.
// Never presented as real OpenCV/Flask processing outputs.
function encodeSvg(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const UI_PREVIEW_SAMPLES = {
  segmentation: {
    original: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
        <defs>
          <radialGradient id="bg" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stop-color="#2a2d3a"/>
            <stop offset="100%" stop-color="#121319"/>
          </radialGradient>
          <linearGradient id="obj" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#6819F5"/>
            <stop offset="100%" stop-color="#45F5C0"/>
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="url(#bg)"/>
        <circle cx="320" cy="200" r="108" fill="url(#obj)" opacity="0.92"/>
        <rect x="130" y="255" width="90" height="65" rx="14" fill="#8b95b5" opacity="0.7"/>
        <text x="24" y="372" fill="#9ea4b8" font-family="monospace" font-size="14">UI SAMPLE INPUT · SYNTHETIC TARGET</text>
      </svg>
    `),
    mask: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
        <rect width="640" height="400" fill="#08080a"/>
        <circle cx="320" cy="200" r="108" fill="#ffffff"/>
        <rect x="130" y="255" width="90" height="65" rx="14" fill="#ffffff"/>
        <text x="24" y="372" fill="#45F5C0" font-family="monospace" font-size="14">UI PREVIEW · ILLUSTRATIVE BINARY MASK</text>
      </svg>
    `),
    overlay: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
        <rect width="640" height="400" fill="#121319"/>
        <circle cx="320" cy="200" r="108" fill="#6819F5" fill-opacity="0.45" stroke="#45F5C0" stroke-width="4"/>
        <rect x="130" y="255" width="90" height="65" rx="14" fill="#6819F5" fill-opacity="0.35" stroke="#45F5C0" stroke-width="3"/>
        <text x="24" y="372" fill="#45F5C0" font-family="monospace" font-size="14">UI PREVIEW · ILLUSTRATIVE CONTOUR OVERLAY</text>
      </svg>
    `),
  },
  enhancement: {
    original: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
        <rect width="640" height="400" fill="#18191f"/>
        <circle cx="220" cy="180" r="95" fill="#2c2e38"/>
        <rect x="330" y="110" width="180" height="170" rx="22" fill="#252730"/>
        <path d="M80 310 Q240 230 390 290 T580 250" stroke="#3c404f" stroke-width="10" fill="none"/>
        <text x="24" y="372" fill="#7c8296" font-family="monospace" font-size="14">UI SAMPLE INPUT · LOW CONTRAST SCENE</text>
      </svg>
    `),
    processed: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
        <defs>
          <linearGradient id="enh" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#6819F5"/>
            <stop offset="100%" stop-color="#45F5C0"/>
          </linearGradient>
        </defs>
        <rect width="640" height="400" fill="#0d0e14"/>
        <circle cx="220" cy="180" r="95" fill="url(#enh)"/>
        <rect x="330" y="110" width="180" height="170" rx="22" fill="#27293d" stroke="#45F5C0" stroke-width="3"/>
        <path d="M80 310 Q240 230 390 290 T580 250" stroke="#45F5C0" stroke-width="10" fill="none"/>
        <text x="24" y="372" fill="#45F5C0" font-family="monospace" font-size="14">UI PREVIEW · ILLUSTRATIVE ENHANCED OUTPUT</text>
      </svg>
    `),
    histogram: [
      { bin: 0, original: 42, processed: 18 },
      { bin: 32, original: 118, processed: 45 },
      { bin: 64, original: 195, processed: 78 },
      { bin: 96, original: 132, processed: 108 },
      { bin: 128, original: 64, processed: 122 },
      { bin: 160, original: 28, processed: 114 },
      { bin: 192, original: 14, processed: 92 },
      { bin: 224, original: 8, processed: 64 },
      { bin: 255, original: 4, processed: 34 },
    ] as HistogramBin[],
  },
  compression: {
    original: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
        <rect width="640" height="400" fill="#121218"/>
        <circle cx="320" cy="185" r="115" fill="#6819F5" opacity="0.85"/>
        <circle cx="360" cy="215" r="75" fill="#45F5C0" opacity="0.85"/>
        <text x="24" y="372" fill="#c7cad8" font-family="monospace" font-size="14">UI SAMPLE INPUT · UNCOMPRESSED PREVIEW</text>
      </svg>
    `),
    processed: encodeSvg(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400">
        <rect width="640" height="400" fill="#121218"/>
        <circle cx="320" cy="185" r="115" fill="#6819F5" opacity="0.82"/>
        <circle cx="360" cy="215" r="75" fill="#45F5C0" opacity="0.82"/>
        <rect x="260" y="140" width="120" height="80" fill="none" stroke="rgba(255,255,255,0.22)" stroke-dasharray="6 4"/>
        <text x="24" y="372" fill="#45F5C0" font-family="monospace" font-size="14">UI PREVIEW · CODEC OUTPUT PREVIEW</text>
      </svg>
    `),
  },
};
