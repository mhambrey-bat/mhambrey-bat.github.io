import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteContent } from "@/data/site-content";
import { PageHeader } from "@/components/sections/page-header";
import { ActionPlanBand } from "@/components/sections/action-plan-band";
import { Reveal } from "@/components/ui/reveal";
import { ScrollZoom } from "@/components/ui/scroll-zoom";

export const metadata: Metadata = {
  title: "Complainant — Cyber Fraud Recovery",
};

export default function ComplainantPage() {
  const { complainantPage } = siteContent;

  return (
    <>
      <PageHeader
        eyebrow={complainantPage.eyebrow}
        title={complainantPage.title}
        description={complainantPage.lead}
        accentEyebrow
        metaTag={complainantPage.metaTag}
      />

      {/* Core Complainant Remedies */}
      <section className="overflow-x-clip bg-light-surface py-section-md lg:py-section-lg border-b-2 border-light-primary">
        <ScrollZoom mode="section" intensity={0.85}>
          <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-xl">
            <Reveal variant="up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b border-light-outline-variant pb-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm uppercase tracking-wider text-light-accent">
                    Scope of Work
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                    {complainantPage.servicesHeading}
                  </h2>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                  {complainantPage.servicesIntro}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
              {complainantPage.services.map((service, idx) => (
                <Reveal key={service.id} delay={idx * 70} variant="up" className="h-full">
                  <article
                    id={service.id}
                    className="group h-full bg-light-surface-container-lowest border-2 border-light-primary p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg transition-colors duration-200 hover:bg-light-surface-container-low/50 scroll-mt-28"
                  >
                    <div className="flex flex-col gap-gutter-md">
                      <header className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
                        <span className="font-mono text-label-sm uppercase tracking-wider text-light-accent">
                          {service.tag}
                        </span>
                        <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                          {service.statute}
                        </span>
                      </header>

                      <h3 className="font-headline text-headline-md text-light-on-surface">
                        {service.title}
                      </h3>

                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {service.summary}
                      </p>

                      <ul className="border-t border-light-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
                        {service.deliverables.map((item, itemIdx) => (
                          <li
                            key={itemIdx}
                            className="flex items-start gap-gutter-sm font-body text-body-md text-light-on-surface"
                          >
                            <span
                              className="w-1.5 h-1.5 bg-light-primary inline-block shrink-0 mt-2.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <footer className="border-t border-light-outline-variant pt-gutter-md">
                      <Link
                        href="/intake"
                        className="inline-flex items-center gap-gutter-sm font-body text-label-lg uppercase tracking-wider text-light-primary hover:underline underline-offset-4 editorial-focus"
                      >
                        <span>Request Consultation</span>
                        <ArrowRight
                          size={15}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="transition-transform duration-150 group-hover:translate-x-1"
                        />
                      </Link>
                    </footer>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </ScrollZoom>
      </section>

      {/* Official 3-Phase Plan of Action */}
      <ActionPlanBand
        eyebrow="Cyber Fraud Recovery Matters"
        heading={complainantPage.planHeading}
        intro={complainantPage.planIntro}
        phases={complainantPage.phases}
        feesNote={complainantPage.feesNote}
        primaryCtaLabel="Request Consultation"
        primaryCtaHref="/intake"
        secondaryCtaLabel="Visit Accused Desk"
        secondaryCtaHref="/accused"
      />
    </>
  );
}
