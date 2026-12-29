import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteContent } from "@/data/site-content";
import { PageHeader } from "@/components/sections/page-header";
import { Reveal } from "@/components/ui/reveal";
import { ScrollZoom } from "@/components/ui/scroll-zoom";

export const metadata: Metadata = {
  title: "Complainant — Cyber Criminality & Recovery",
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
                    Cyber Criminality Section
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
                <Reveal key={service.id} delay={idx * 75} variant="up" className="h-full">
                  <article
                    id={service.id}
                    className="group h-full bg-light-surface-container-lowest border-2 border-light-primary p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg transition-colors duration-200 hover:bg-light-surface-container-low/50 scroll-mt-24"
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

                    <footer className="border-t border-light-outline-variant pt-gutter-md flex items-center justify-between gap-gutter-md">
                      <Link
                        href="/intake"
                        className="inline-flex items-center gap-gutter-sm font-body text-label-lg uppercase tracking-wider text-light-primary hover:underline underline-offset-4 editorial-focus"
                      >
                        <span>Initiate {service.tag}</span>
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

      {/* Dark Charcoal Action Protocol */}
      <section className="overflow-x-clip bg-dark-surface text-dark-on-surface py-section-md lg:py-section-lg border-b-2 border-light-primary">
        <ScrollZoom mode="section" intensity={0.9}>
          <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-xl">
            <Reveal variant="up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b border-dark-outline-variant pb-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm uppercase tracking-wider text-dark-on-surface-variant">
                    Workflow
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
                    {complainantPage.protocolHeading}
                  </h2>
                </div>
                <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
                  {complainantPage.protocolIntro}
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
              {complainantPage.protocol.map((step, idx) => (
                <Reveal key={step.index} delay={idx * 70} variant="up">
                  <div className="border-t-2 border-dark-primary pt-gutter-md flex flex-col gap-gutter-sm h-full">
                    <span className="font-mono text-label-sm uppercase text-dark-accent">
                      Step {step.index}
                    </span>
                    <h3 className="font-headline text-headline-md text-dark-on-surface">
                      {step.title}
                    </h3>
                    <p className="font-body text-body-md text-dark-on-surface-variant">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="pt-gutter-md flex flex-wrap gap-gutter-md">
              <Link
                href="/intake"
                className="group inline-flex items-center justify-center gap-gutter-sm bg-dark-primary text-dark-on-primary border-2 border-dark-primary px-gutter-lg py-gutter-md font-body text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-transparent hover:text-dark-primary editorial-focus-dark"
              >
                <span>Report a Cyber Fraud Matter</span>
                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/accused"
                className="inline-flex items-center justify-center border-2 border-dark-outline-variant text-dark-on-surface px-gutter-lg py-gutter-md font-body text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:border-dark-primary editorial-focus-dark"
              >
                Visit Accused Desk
              </Link>
            </div>
          </div>
        </ScrollZoom>
      </section>
    </>
  );
}
