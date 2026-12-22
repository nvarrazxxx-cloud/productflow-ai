"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WORKFLOW_NODES } from "@/lib/content";

export function InteractiveWorkflowSection({
  showLink = true,
}: {
  showLink?: boolean;
}) {
  const [selectedId, setSelectedId] = useState(WORKFLOW_NODES[0].id);
  const activeIndex = WORKFLOW_NODES.findIndex((n) => n.id === selectedId);
  const current = WORKFLOW_NODES[activeIndex] ?? WORKFLOW_NODES[0];

  return (
    <section
      id="workflow"
      className="border-b border-white/10 bg-[#070709] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-light tracking-[-0.025em] text-white sm:text-4xl">
              Interactive Workflow
            </h2>
            <p className="mt-4 text-base text-white/60">
              Выберите этап контура, чтобы посмотреть, как данные проходят от
              сообщения клиента до обновления CRM и контролируемого ответа.
            </p>
          </div>
          {showLink ? (
            <Link
              href="/workflow"
              className="inline-flex items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
            >
              <span>Открыть схему полностью</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        {/* Interactive node bar */}
        <div
          role="tablist"
          aria-label="Workflow architecture stages"
          className="mt-14 grid grid-cols-1 border-y border-white/15 md:grid-cols-4"
        >
          {WORKFLOW_NODES.map((node, index) => {
            const isSelected = node.id === current.id;
            const isCompleted = index <= activeIndex;

            return (
              <button
                key={node.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`workflow-panel-${node.id}`}
                onClick={() => setSelectedId(node.id)}
                className={`relative flex flex-col items-start border-b border-white/10 px-6 py-7 text-left transition-colors md:border-b-0 md:border-r md:last:border-r-0 ${
                  isSelected ? "bg-white/[0.05]" : "hover:bg-white/[0.02]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="font-mono text-xs text-white/40">
                    {node.stage}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full transition-all ${
                      isSelected
                        ? "bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)]"
                        : isCompleted
                        ? "bg-white/55"
                        : "bg-white/15"
                    }`}
                  />
                </div>
                <span className="mt-4 text-base font-medium text-white">
                  {node.title}
                </span>
                <span className="mt-1 font-mono text-xs text-white/45">
                  {node.protocol}
                </span>
                {isSelected ? (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 right-0 h-px bg-white"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Stage inspector */}
        <div
          id={`workflow-panel-${current.id}`}
          role="tabpanel"
          className="grid grid-cols-1 gap-10 border-b border-white/10 py-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-white/45">
              STAGE {current.stage} / {current.protocol}
            </p>
            <h3 className="mt-3 text-2xl font-light text-white">
              {current.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {current.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7 lg:border-l lg:border-white/10 lg:pl-10">
            <div>
              <h4 className="text-xs font-medium text-white/40">Inputs</h4>
              <ul className="mt-3 space-y-2 text-sm text-white/80">
                {current.inputs.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white/50" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-medium text-white/40">Outputs</h4>
              <ul className="mt-3 space-y-2 text-sm text-white/80">
                {current.outputs.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-white/10 pt-6 sm:col-span-2">
              <h4 className="text-xs font-medium text-white/40">
                Reliability & Control
              </h4>
              <p className="mt-2 text-sm text-white/70">{current.reliability}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
