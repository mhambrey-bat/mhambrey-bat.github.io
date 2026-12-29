import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteContent } from "@/data/site-content";
import { PageHeader } from "@/components/sections/page-header";
import { ContentSlot } from "@/components/ui/content-slot";

export const metadata: Metadata = {
  title: "Practice Areas",
};

export default function PracticePage() {
  return (
    <>
      <PageHeader
        eyebrow={siteContent.practiceSection.eyebrow}
        title={siteContent.practiceSection.heading}
        description={siteContent.practiceSection.intro}
        descriptionPlaceholder="Practice Areas Overview — Criminal Defense & Cyber Crime Litigation"
        metaTag="CRIMINAL // CYBER // FRAUD"
      />

      {/* Detailed Practice Pillars */}
      <section className="bg-light-surface border-b-2 border-light-primary">
        <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin divide-y-2 divide-light-primary">
          {siteContent.practicePillars.map((pillar) => (
            <div
              key={pillar.id}
              id={pillar.id}
              className="py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl scroll-mt-24"
            >
              <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                <span
                  className={`font-mono text-label-sm uppercase tracking-wider ${
                    pillar.accent
                      ? "text-light-accent"
                      : "text-light-on-surface-variant"
                  }`}
                >
                  {pillar.eyebrow}
                </span>

                <ContentSlot
                  value={pillar.title}
                  placeholder={`Pillar ${pillar.index} Heading`}
                  variant="heading"
                  as="h2"
                  className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
                />

                <ContentSlot
                  value={pillar.detailedOverview || pillar.summary}
                  placeholder={`Detailed ${pillar.index} Practice Narrative`}
                  variant="block"
                  as="p"
                  minHeightClass="min-h-[140px]"
                  className="font-body text-body-md text-light-on-surface-variant"
                />

                <div className="border-t border-light-outline-variant pt-gutter-md flex items-center justify-between gap-gutter-md">
                  <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                    Key Statutes
                  </span>
                  <ContentSlot
                    value={pillar.statuteRef}
                    placeholder="Statutory Citations"
                    variant="line"
                    className="font-mono text-label-sm text-light-on-surface"
                  />
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
                {pillar.focusAreas.map((area, areaIdx) => (
                  <article
                    key={areaIdx}
                    className="bg-light-surface-container-lowest border border-light-outline-variant border-t-2 border-t-light-primary p-gutter-lg flex flex-col gap-gutter-md"
                  >
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                        {pillar.index}.{areaIdx + 1}
                      </span>
                      <ContentSlot
                        value={area.statute}
                        placeholder="Statute"
                        className="font-mono text-label-sm text-light-on-surface-variant"
                      />
                    </div>
                    <ContentSlot
                      value={area.label}
                      placeholder={`Sub-Practice 0${areaIdx + 1} Title`}
                      variant="heading"
                      as="h3"
                      className="font-title text-title-lg text-light-on-surface"
                    />
                    <ContentSlot
                      value={area.description}
                      placeholder="Scope & Representation Details"
                      variant="block"
                      as="p"
                      minHeightClass="min-h-[76px]"
                      className="font-body text-body-md text-light-on-surface-variant"
                    />
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Response Protocol — Inverted Dark Charcoal Band */}
      <section className="bg-dark-surface text-dark-on-surface py-section-md lg:py-section-lg">
        <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b border-dark-outline-variant pb-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm uppercase tracking-wider text-dark-on-surface-variant">
                {siteContent.responseProtocol.eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
                {siteContent.responseProtocol.heading}
              </h2>
            </div>
            <div className="w-full md:max-w-sm">
              <ContentSlot
                value={siteContent.responseProtocol.intro}
                placeholder="Engagement Protocol Note"
                tone="dark"
                variant="line"
                className="font-body text-body-md text-dark-on-surface-variant"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
            {siteContent.responseProtocol.steps.map((step) => (
              <div
                key={step.index}
                className="border-t-2 border-dark-primary pt-gutter-md flex flex-col gap-gutter-sm"
              >
                <span className="font-mono text-label-sm uppercase text-dark-on-surface-variant">
                  Step {step.index}
                </span>
                <ContentSlot
                  value={step.title}
                  placeholder={`Stage ${step.index} Title`}
                  tone="dark"
                  variant="line"
                  as="h3"
                  className="font-headline text-headline-md text-dark-on-surface"
                />
                <ContentSlot
                  value={step.description}
                  placeholder={`Stage ${step.index} Description`}
                  tone="dark"
                  variant="block"
                  as="p"
                  minHeightClass="min-h-[96px]"
                  className="font-body text-body-md text-dark-on-surface-variant"
                />
              </div>
            ))}
          </div>

          <div className="pt-gutter-md">
            <Link
              href="/intake"
              className="inline-flex items-center justify-center gap-gutter-sm bg-dark-primary text-dark-on-primary border-2 border-dark-primary px-gutter-lg py-gutter-md font-body text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-transparent hover:text-dark-primary editorial-focus-dark"
            >
              <span>Initiate Confidential Inquiry</span>
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
