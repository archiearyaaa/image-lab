import React from "react";
import { LearningModuleView } from "@/components/learning/LearningModuleView";
import { LEARNING_MODULES } from "@/lib/learningContent";

export const metadata = {
  title: "Materi Segmentation & Morphology",
};

export default function LearningSegmentationPage() {
  return <LearningModuleView spec={LEARNING_MODULES.segmentation} />;
}
