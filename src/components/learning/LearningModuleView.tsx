import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, FlaskConical } from "lucide-react";
import { PageContainer, PageHeader } from "@/components/layout/PageContainer";
import { MiniQuiz } from "@/components/learning/MiniQuiz";
import type { LearningModuleSpec } from "@/lib/learningContent";

interface LearningModuleViewProps {
  spec: LearningModuleSpec;
}

export function LearningModuleView({ spec }: LearningModuleViewProps) {
  return (
    <PageContainer>
      <div className="mb-5">
        <Link
          href="/learning"
          className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A1B2] transition-colors hover:text-[#45F5C0]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Learning Center
        </Link>
      </div>

      <PageHeader
        eyebrow={`LEARNING CENTER · ${spec.slug.toUpperCase()}`}
        title={spec.title}
        description={spec.overview}
        accent={spec.accent}
        actions={
          <Link
            href={spec.workspaceHref}
            className="inline-flex items-center gap-2 rounded-xl bg-[#6819F5] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(104,25,245,0.4)] transition-all hover:bg-[#7A35FF]"
          >
            <FlaskConical className="h-4 w-4" />
            {spec.workspaceLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      {/* Quick Anchor Index & Evaluation Metrics Box */}
      <div className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="studio-panel rounded-2xl p-5 lg:col-span-5">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.14em] text-[#45F5C0]">
            <BookOpen className="h-4 w-4" />
            Daftar Topik
          </div>
          <ul className="mt-3 space-y-2">
            {spec.topics.map((topic, index) => (
              <li key={topic.id}>
                <a
                  href={`#${topic.id}`}
                  className="flex items-center justify-between rounded-lg border border-white/6 bg-[#131318] px-3 py-2 text-sm text-[#D8D8E4] transition-colors hover:border-[#6819F5]/60 hover:text-white"
                >
                  <span>
                    <span className="mr-2 font-mono text-xs text-[#6E6E80]">
                      0{index + 1}
                    </span>
                    {topic.title}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#6E6E80]" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="studio-panel rounded-2xl p-5 lg:col-span-7">
          <div className="font-mono text-xs uppercase tracking-[0.14em] text-[#A77BFF]">
            Prinsip Metrik Evaluasi Modul
          </div>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {spec.keyMetrics.map((metric) => (
              <div
                key={metric.name}
                className="rounded-xl border border-white/8 bg-[#121216] p-3.5"
              >
                <p className="font-mono text-xs font-semibold text-[#45F5C0]">
                  {metric.name}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1B2]">
                  {metric.requirement}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Topic Cards */}
      <div className="space-y-6">
        {spec.topics.map((topic, idx) => (
          <article
            key={topic.id}
            id={topic.id}
            className="studio-panel scroll-mt-24 rounded-2xl p-6"
          >
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/8 pb-4">
              <div>
                <span className="font-mono text-xs text-[#45F5C0]">
                  MATERI 0{idx + 1}
                </span>
                <h2 className="mt-1 font-[family-name:var(--font-display)] text-xl font-bold text-white">
                  {topic.title}
                </h2>
                <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[#A1A1B2]">
                  {topic.summary}
                </p>
              </div>
              <Link
                href={spec.workspaceHref}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#45F5C0] transition-colors hover:border-[#45F5C0]/50"
              >
                Coba di Workspace
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-4 lg:col-span-7">
                <div>
                  <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#6E6E80]">
                    Cara Kerja Algoritma
                  </h3>
                  <ol className="mt-2.5 space-y-2 text-sm text-[#D8D8E4]">
                    {topic.howItWorks.map((step, stepIdx) => (
                      <li key={step} className="flex gap-2.5">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6819F5]/20 font-mono text-[11px] text-[#A77BFF]">
                          {stepIdx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {topic.formula ? (
                  <div className="rounded-xl border border-[#6819F5]/35 bg-[#121218] p-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A77BFF]">
                      Formula Matematis
                    </span>
                    <p className="mt-1.5 overflow-x-auto font-mono text-sm font-semibold text-[#45F5C0]">
                      {topic.formula}
                    </p>
                    {topic.formulaNote ? (
                      <p className="mt-1.5 text-xs text-[#A1A1B2]">
                        {topic.formulaNote}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </div>

              <div className="space-y-3 lg:col-span-5">
                <div className="rounded-xl border border-white/8 bg-[#121216] p-4">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#45F5C0]">
                    Kelebihan
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#D8D8E4]">
                    {topic.strengths.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/8 bg-[#121216] p-4">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-amber-300">
                    Keterbatasan
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#A1A1B2]">
                    {topic.limitations.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-white/8 bg-[#121216] p-4">
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A77BFF]">
                    Contoh Penerapan
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#A1A1B2]">
                    {topic.applications.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Mini Quiz */}
      <div className="mt-8">
        <MiniQuiz questions={spec.quiz} />
      </div>
    </PageContainer>
  );
}
