"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import type { MatterCategory, MatterRecord } from "@/data/site-content";
import { ContentSlot } from "@/components/ui/content-slot";

interface MattersLedgerProps {
  matters: MatterRecord[];
  showFilters?: boolean;
  showSummaryColumn?: boolean;
  syncQueryParam?: boolean;
}

const filterOptions: Array<{ value: "all" | MatterCategory; label: string }> = [
  { value: "all", label: "All Matters" },
  { value: "criminal", label: "Criminal Defense" },
  { value: "cyber", label: "Cyber & Fraud" },
  { value: "regulatory", label: "Regulatory" },
];

const validCategories = new Set<string>(["all", "criminal", "cyber", "regulatory"]);

const categoryLabel: Record<MatterCategory, string> = {
  criminal: "Criminal Defense",
  cyber: "Cyber & Fraud",
  regulatory: "Regulatory",
};

function MattersLedgerInner({
  matters,
  showFilters = false,
  showSummaryColumn = false,
  initialFilter = "all",
}: {
  matters: MatterRecord[];
  showFilters?: boolean;
  showSummaryColumn?: boolean;
  initialFilter?: "all" | MatterCategory;
}) {
  const [activeFilter, setActiveFilter] = useState<"all" | MatterCategory>(initialFilter);

  useEffect(() => {
    setActiveFilter(initialFilter);
  }, [initialFilter]);

  const filtered =
    activeFilter === "all"
      ? matters
      : matters.filter((item) => item.category === activeFilter);

  return (
    <div className="flex flex-col gap-gutter-lg">
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter matters by practice category"
          className="flex flex-wrap items-center gap-gutter-sm"
        >
          {filterOptions.map((option) => {
            const isActive = activeFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(option.value)}
                className={`border-2 px-gutter-md py-gutter-sm font-mono text-label-sm uppercase tracking-wider transition-colors duration-state-change ease-state-change editorial-focus-dark ${
                  isActive
                    ? "bg-dark-primary text-dark-on-primary border-dark-primary"
                    : "bg-transparent text-dark-on-surface border-dark-outline-variant hover:border-dark-primary"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Mobile stacked ledger cards (no sideways scrolling on phones) */}
      <div className="md:hidden border-t-2 border-dark-primary divide-y divide-dark-outline-variant">
        {filtered.map((matter, idx) => (
          <article key={`mob-${matter.id}`} className="py-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
              <ContentSlot
                value={matter.docket}
                placeholder={`Docket 0${idx + 1}`}
                tone="dark"
                className="font-mono text-label-sm text-dark-on-surface-variant"
              />
              <span className="inline-block border border-dark-outline-variant px-gutter-sm py-0.5 font-mono text-[11px] uppercase tracking-wider text-dark-on-surface-variant">
                {categoryLabel[matter.category]}
              </span>
            </div>

            <ContentSlot
              value={matter.title}
              placeholder="Matter Title"
              tone="dark"
              variant="line"
              as="h3"
              className="font-body text-title-md text-dark-on-surface"
            />

            <ContentSlot
              value={matter.statute}
              placeholder="Applicable Statute"
              tone="dark"
              className="font-mono text-label-sm text-dark-accent"
            />

            {showSummaryColumn && (
              <ContentSlot
                value={matter.summary}
                placeholder="Brief Matter Summary"
                tone="dark"
                variant="block"
                minHeightClass="min-h-[44px]"
                className="font-body text-body-md text-dark-on-surface-variant"
              />
            )}

            <div className="grid grid-cols-2 gap-gutter-md pt-gutter-xs border-t border-dark-outline-variant/60">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-dark-outline">
                  Jurisdiction
                </span>
                <ContentSlot
                  value={matter.jurisdiction}
                  placeholder="Court / Forum"
                  tone="dark"
                  className="font-mono text-label-sm text-dark-on-surface-variant"
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-dark-outline">
                  Disposition
                </span>
                <ContentSlot
                  value={matter.disposition}
                  placeholder="Outcome"
                  tone="dark"
                  className="font-body text-body-md text-dark-on-surface"
                />
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Tablet & Desktop Ledger Table */}
      <div className="hidden md:block w-full overflow-x-auto border-t-2 border-dark-primary">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="border-b border-dark-outline-variant">
              <th
                scope="col"
                className="py-gutter-md pr-gutter-lg font-mono text-label-sm uppercase tracking-wider text-dark-on-surface-variant"
              >
                Docket / Year
              </th>
              <th
                scope="col"
                className="py-gutter-md pr-gutter-lg font-mono text-label-sm uppercase tracking-wider text-dark-on-surface-variant"
              >
                Matter &amp; Statute
              </th>
              <th
                scope="col"
                className="py-gutter-md pr-gutter-lg font-mono text-label-sm uppercase tracking-wider text-dark-on-surface-variant"
              >
                Jurisdiction
              </th>
              <th
                scope="col"
                className="py-gutter-md pr-gutter-lg font-mono text-label-sm uppercase tracking-wider text-dark-on-surface-variant"
              >
                Disposition
              </th>
              {showSummaryColumn && (
                <th
                  scope="col"
                  className="py-gutter-md font-mono text-label-sm uppercase tracking-wider text-dark-on-surface-variant"
                >
                  Category
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-outline-variant">
            {filtered.map((matter, idx) => (
              <tr
                key={matter.id}
                className="transition-colors duration-state-change hover:bg-dark-surface-container-low align-top"
              >
                <td className="py-gutter-lg pr-gutter-lg whitespace-nowrap">
                  <ContentSlot
                    value={matter.docket}
                    placeholder={`Docket 0${idx + 1}`}
                    tone="dark"
                    variant="line"
                    className="font-mono text-mono-md text-dark-on-surface-variant"
                  />
                </td>
                <td className="py-gutter-lg pr-gutter-lg">
                  <div className="flex flex-col gap-gutter-xs">
                    <ContentSlot
                      value={matter.title}
                      placeholder="Matter Title"
                      tone="dark"
                      variant="line"
                      className="font-body text-title-md text-dark-on-surface"
                    />
                    <ContentSlot
                      value={matter.statute}
                      placeholder="Applicable Statute"
                      tone="dark"
                      className="font-mono text-label-sm text-dark-on-surface-variant"
                    />
                    {showSummaryColumn && (
                      <div className="pt-gutter-xs max-w-xl">
                        <ContentSlot
                          value={matter.summary}
                          placeholder="Brief Matter Summary"
                          tone="dark"
                          variant="block"
                          minHeightClass="min-h-[44px]"
                          className="font-body text-body-md text-dark-on-surface-variant"
                        />
                      </div>
                    )}
                  </div>
                </td>
                <td className="py-gutter-lg pr-gutter-lg whitespace-nowrap">
                  <ContentSlot
                    value={matter.jurisdiction}
                    placeholder="Court / Forum"
                    tone="dark"
                    variant="line"
                    className="font-mono text-mono-md text-dark-on-surface-variant"
                  />
                </td>
                <td className="py-gutter-lg pr-gutter-lg">
                  <ContentSlot
                    value={matter.disposition}
                    placeholder="Outcome / Status"
                    tone="dark"
                    variant="line"
                    className="font-body text-body-md text-dark-on-surface"
                  />
                </td>
                {showSummaryColumn && (
                  <td className="py-gutter-lg whitespace-nowrap">
                    <span className="inline-block border border-dark-outline-variant px-gutter-sm py-gutter-xs font-mono text-label-sm uppercase tracking-wider text-dark-on-surface-variant">
                      {categoryLabel[matter.category]}
                    </span>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MattersLedgerWithParams(props: Omit<MattersLedgerProps, "syncQueryParam">) {
  const searchParams = useSearchParams();
  const param = searchParams.get("category") ?? "all";
  const initialFilter = validCategories.has(param)
    ? (param as "all" | MatterCategory)
    : "all";

  return <MattersLedgerInner {...props} initialFilter={initialFilter} />;
}

export function MattersLedger({
  syncQueryParam = false,
  ...rest
}: MattersLedgerProps) {
  if (syncQueryParam) {
    return <MattersLedgerWithParams {...rest} />;
  }
  return <MattersLedgerInner {...rest} initialFilter="all" />;
}
