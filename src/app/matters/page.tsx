import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteContent } from "@/data/site-content";
import { PageHeader } from "@/components/sections/page-header";
import { MattersLedger } from "@/components/sections/matters-ledger";
import { ContentSlot } from "@/components/ui/content-slot";

export const metadata: Metadata = {
  title: "Matters",
};

export default function MattersPage() {
  return (
    <>
      <PageHeader
        eyebrow={siteContent.mattersSection.eyebrow}
        title={siteContent.mattersSection.heading}
        description={siteContent.mattersSection.intro}
        descriptionPlaceholder="Representative Record Introduction & Confidentiality Note"
        metaTag="ARCHIVE // DOCKET LEDGER"
      />

      <section className="bg-dark-surface text-dark-on-surface py-section-md lg:py-section-lg border-b-2 border-light-primary">
        <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-xl">
          <Suspense
            fallback={
              <MattersLedger
                matters={siteContent.matters}
                showFilters
                showSummaryColumn
              />
            }
          >
            <MattersLedger
              matters={siteContent.matters}
              showFilters
              showSummaryColumn
              syncQueryParam
            />
          </Suspense>

          <div className="border-t border-dark-outline-variant pt-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
            <div className="max-w-2xl">
              <ContentSlot
                value={siteContent.mattersSection.note}
                placeholder="Prior Results / Outcome Disclaimer Note"
                tone="dark"
                variant="line"
                className="font-mono text-label-sm text-dark-on-surface-variant"
              />
            </div>

            <Link
              href="/intake"
              className="inline-flex items-center justify-center gap-gutter-sm border-2 border-dark-primary bg-transparent text-dark-primary px-gutter-lg py-gutter-md font-body text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-dark-primary hover:text-dark-on-primary editorial-focus-dark shrink-0"
            >
              <span>Request Consultation</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
