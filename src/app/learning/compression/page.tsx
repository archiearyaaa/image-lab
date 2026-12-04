import React from "react";
import { LearningModuleView } from "@/components/learning/LearningModuleView";
import { LEARNING_MODULES } from "@/lib/learningContent";

export const metadata = {
  title: "Materi Image Compression",
};

export default function LearningCompressionPage() {
  return <LearningModuleView spec={LEARNING_MODULES.compression} />;
}
