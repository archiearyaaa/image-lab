import React from "react";
import { LearningModuleView } from "@/components/learning/LearningModuleView";
import { LEARNING_MODULES } from "@/lib/learningContent";

export const metadata = {
  title: "Materi Image Enhancement",
};

export default function LearningEnhancementPage() {
  return <LearningModuleView spec={LEARNING_MODULES.enhancement} />;
}
