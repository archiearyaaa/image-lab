import React from "react";

interface WorkspaceShellProps {
  controls: React.ReactNode;
  viewport: React.ReactNode;
}

export function WorkspaceShell({ controls, viewport }: WorkspaceShellProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      <aside
        aria-label="Panel kontrol dan parameter"
        className="studio-panel rounded-2xl p-5 lg:col-span-5 xl:col-span-4"
      >
        {controls}
      </aside>
      <section
        aria-label="Area hasil dan perbandingan visual"
        className="space-y-5 lg:col-span-7 xl:col-span-8"
      >
        {viewport}
      </section>
    </div>
  );
}
