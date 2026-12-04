"use client";

import React, { useState } from "react";
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from "lucide-react";
import type { QuizQuestion } from "@/lib/learningContent";

interface MiniQuizProps {
  questions: QuizQuestion[];
}

export function MiniQuiz({ questions }: MiniQuizProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  if (questions.length === 0) return null;

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  return (
    <section
      aria-label="Kuis pemahaman singkat"
      className="studio-panel rounded-2xl p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#6819F5]/20 text-[#A77BFF]">
            <HelpCircle className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
              Mini Quiz Pemahaman
            </h2>
            <p className="text-xs text-[#A1A1B2]">
              Uji pemahaman konsep sebelum mempraktikkan parameter di workspace.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {answeredCount > 0 ? (
            <span className="rounded-full border border-[#45F5C0]/35 bg-[#45F5C0]/10 px-3 py-1 font-mono text-xs text-[#45F5C0]">
              Skor: {correctCount}/{questions.length}
            </span>
          ) : null}
          {answeredCount > 0 ? (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-2.5 py-1.5 text-xs text-[#A1A1B2] transition-colors hover:border-white/25 hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Ulangi
            </button>
          ) : null}
        </div>
      </div>

      <div className="mt-5 space-y-6">
        {questions.map((q, qIdx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div
              key={q.id}
              className="rounded-xl border border-white/8 bg-[#121216] p-4"
            >
              <p className="text-sm font-medium text-white">
                <span className="mr-2 font-mono text-xs text-[#45F5C0]">
                  0{qIdx + 1}.
                </span>
                {q.question}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {q.options.map((option, optIdx) => {
                  const selected = picked === optIdx;
                  const rightOption = optIdx === q.correctIndex;
                  let btnStyle =
                    "border-white/10 bg-[#17171E] text-[#D2D2DF] hover:border-[#6819F5]/60";

                  if (isAnswered) {
                    if (rightOption) {
                      btnStyle =
                        "border-[#45F5C0]/60 bg-[#45F5C0]/12 text-[#E9FFF8]";
                    } else if (selected) {
                      btnStyle =
                        "border-rose-500/60 bg-rose-500/12 text-rose-100";
                    } else {
                      btnStyle = "border-white/6 bg-[#131318] text-[#6E6E80]";
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                      }
                      className={`flex items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors ${btnStyle}`}
                    >
                      <span>{option}</span>
                      {isAnswered && rightOption ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#45F5C0]" />
                      ) : isAnswered && selected && !rightOption ? (
                        <XCircle className="h-4 w-4 shrink-0 text-rose-400" />
                      ) : null}
                    </button>
                  );
                })}
              </div>

              {isAnswered ? (
                <p
                  className={`mt-3 rounded-lg border px-3 py-2 text-xs leading-relaxed ${
                    isCorrect
                      ? "border-[#45F5C0]/30 bg-[#45F5C0]/8 text-[#C8FFF0]"
                      : "border-amber-400/30 bg-amber-400/8 text-amber-100"
                  }`}
                >
                  {q.explanation}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
