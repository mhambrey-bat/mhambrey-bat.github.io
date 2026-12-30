import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteContent } from "@/data/site-content";
import { PageHeader } from "@/components/sections/page-header";
import { Reveal } from "@/components/ui/reveal";
import { ScrollZoom } from "@/components/ui/scroll-zoom";

export const metadata: Metadata = {
  title: "About Us — Est. 2018",
};

export default function AboutPage() {
  const { aboutPage, partners } = siteContent;

  return (
    <>
      <PageHeader
        eyebrow={aboutPage.eyebrow}
        title={aboutPage.title}
        description={aboutPage.lead}
        metaTag={aboutPage.metaTag}
      />

      {/* Figures Band */}
      <section className="bg-light-surface border-b-2 border-light-primary">
        <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-px bg-light-outline-variant">
            {aboutPage.figures.map((fig, idx) => (
              <Reveal
                key={fig.label}
                delay={idx * 65}
                variant="up"
                className="bg-light-surface-container-lowest p-gutter-lg lg:p-gutter-xl flex flex-col gap-gutter-xs"
              >
                <span className="font-headline text-display-md-mobile lg:text-display-md text-light-primary leading-none tabular-nums">
                  {fig.value}
                </span>
                <span className="font-body text-title-md text-light-on-surface pt-gutter-xs">
                  {fig.label}
                </span>
                <span className="font-mono text-label-sm uppercase text-light-outline">
                  {fig.note}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Narrative + Courthouse Architectural Plate */}
      <section className="overflow-x-clip bg-light-surface-container-lowest py-section-md lg:py-section-lg border-b-2 border-light-primary">
        <ScrollZoom mode="section" intensity={0.8}>
          <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <Reveal variant="up" className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <span className="font-mono text-label-sm uppercase tracking-wider text-light-accent">
                Our Story // Est. 2018
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                {aboutPage.narrativeTitle}
              </h2>
              <div className="flex flex-col gap-gutter-md max-w-prose">
                {aboutPage.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="font-body text-body-lg text-light-on-surface-variant text-pretty"
                  >
                    {p}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap gap-gutter-md pt-gutter-xs">
                <Link
                  href="/complainant"
                  className="inline-flex items-center gap-gutter-sm border-2 border-light-primary bg-light-primary text-light-on-primary-container px-gutter-lg py-gutter-sm font-body text-label-lg uppercase tracking-wider transition-colors duration-150 hover:bg-transparent hover:text-light-primary editorial-focus"
                >
                  <span>Complainant Desk</span>
                  <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <Link
                  href="/accused"
                  className="inline-flex items-center gap-gutter-sm border-2 border-light-primary bg-transparent text-light-primary px-gutter-lg py-gutter-sm font-body text-label-lg uppercase tracking-wider transition-colors duration-150 hover:bg-light-primary hover:text-light-on-primary-container editorial-focus"
                >
                  <span>Accused Desk</span>
                  <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
              <div className="border-2 border-light-primary overflow-hidden bg-light-surface-container-low">
                <ScrollZoom mode="photo-zoom-out" intensity={1.1}>
                  <Image
                    src={siteContent.hero.imageSrc}
                    alt="Monochrome architectural courthouse"
                    width={900}
                    height={1200}
                    className="w-full aspect-[3/4] object-cover block"
                  />
                </ScrollZoom>
              </div>
              <div className="flex items-center justify-between border-t border-light-outline-variant pt-gutter-xs font-mono text-label-sm uppercase text-light-on-surface-variant">
                <span>Mhambrey &amp; Co.</span>
                <span>Est. 2018</span>
              </div>
            </div>
          </div>
        </ScrollZoom>
      </section>

      {/* Operating Principles & Timeline (Dark Charcoal Band) */}
      <section className="overflow-x-clip bg-dark-surface text-dark-on-surface py-section-md lg:py-section-lg border-b-2 border-light-primary">
        <ScrollZoom mode="section" intensity={0.85}>
          <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-section-md">
            {/* Principles */}
            <div className="flex flex-col gap-gutter-xl">
              <div className="border-b border-dark-outline-variant pb-gutter-md">
                <span className="font-mono text-label-sm uppercase tracking-wider text-dark-on-surface-variant">
                  Philosophy
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface mt-gutter-xs">
                  {aboutPage.pillarsHeading}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
                {aboutPage.pillars.map((pillar, idx) => (
                  <Reveal key={pillar.index} delay={idx * 75} variant="up">
                    <div className="border-t-2 border-dark-primary pt-gutter-md flex flex-col gap-gutter-sm">
                      <span className="font-mono text-label-sm uppercase text-dark-accent">
                        {pillar.index}
                      </span>
                      <h3 className="font-headline text-headline-md text-dark-on-surface">
                        {pillar.title}
                      </h3>
                      <p className="font-body text-body-md text-dark-on-surface-variant">
                        {pillar.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Chambers Timeline */}
            <div className="flex flex-col gap-gutter-xl">
              <div className="border-b border-dark-outline-variant pb-gutter-md">
                <span className="font-mono text-label-sm uppercase tracking-wider text-dark-on-surface-variant">
                  Evolution
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface mt-gutter-xs">
                  {aboutPage.timelineHeading}
                </h2>
              </div>

              <div className="divide-y divide-dark-outline-variant border-b border-dark-outline-variant">
                {aboutPage.timeline.map((item, idx) => (
                  <Reveal key={item.year} delay={idx * 65} variant="up">
                    <div className="py-gutter-lg grid grid-cols-1 md:grid-cols-12 gap-gutter-md items-baseline">
                      <span className="md:col-span-2 font-mono text-title-lg text-dark-accent tabular-nums">
                        {item.year}
                      </span>
                      <h3 className="md:col-span-4 font-headline text-headline-md text-dark-on-surface">
                        {item.title}
                      </h3>
                      <p className="md:col-span-6 font-body text-body-md text-dark-on-surface-variant">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </ScrollZoom>
      </section>

      {/* Leadership Preview */}
      <section className="bg-light-surface py-section-md lg:py-section-lg border-b-2 border-light-primary">
        <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
            <div>
              <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                Leadership &amp; Chambers
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-gutter-xs">
                Our Team
              </h2>
            </div>
            <Link
              href="/partners"
              className="inline-flex items-center gap-gutter-xs font-mono text-label-sm uppercase tracking-wider text-light-primary hover:underline underline-offset-4 editorial-focus"
            >
              <span>Full Profiles</span>
              <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
            {partners.map((partner, idx) => (
              <Reveal key={partner.id} delay={idx * 75} variant="up" className="h-full">
                <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant border-t-2 border-t-light-primary p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="border border-light-primary overflow-hidden bg-light-surface-container-low">
                    <Image
                      src={partner.image}
                      alt={partner.imageAlt}
                      width={600}
                      height={800}
                      className="w-full aspect-[3/4] object-cover block"
                    />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                      {partner.roleEyebrow}
                    </span>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      {partner.name}
                    </h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {partner.shortBio}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
