export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Learning", href: "/learning" },
  { label: "Segmentation", href: "/segmentation" },
  { label: "Enhancement", href: "/enhancement" },
  { label: "Compression", href: "/compression" },
  { label: "Analysis", href: "/analysis" },
  { label: "History", href: "/history" },
];

export const SECONDARY_NAV_ITEMS: NavItem[] = [
  { label: "Team", href: "/team" },
  { label: "About", href: "/about" },
];

export const ALL_MODULES = [
  {
    id: "segmentation",
    title: "Image Segmentation",
    subtitle: "Otsu, Adaptive, HSV, GrabCut & Morphology",
    href: "/segmentation",
    learningHref: "/learning/segmentation",
    accent: "#6819F5",
  },
  {
    id: "enhancement",
    title: "Image Enhancement",
    subtitle: "Gamma, CLAHE, Median, Gaussian & Unsharp",
    href: "/enhancement",
    learningHref: "/learning/enhancement",
    accent: "#45F5C0",
  },
  {
    id: "compression",
    title: "Image Compression",
    subtitle: "JPEG, PNG & WebP Codec Optimization",
    href: "/compression",
    learningHref: "/learning/compression",
    accent: "#8B4DFF",
  },
] as const;
