import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteContent } from "@/data/site-content";
import { HeroTriptych } from "@/components/sections/hero-triptych";
import { KpiStrip } from "@/components/sections/kpi-strip";
import { CaseBlogsSection } from "@/components/sections/case-blogs";
import { MattersLedger } from "@/components/sections/matters-ledger";
import { Reveal } from "@/components/ui/reveal";
import { ScrollZoom } from "@/components/ui/scroll-zoom";

/**
 * Landing page:
 * 1. Pure interactive 3-panel logo hero (no resting text on the emblem itself)
 *      Left   → /complainant (Complainant)
 *      Center → /partners    (Our Team)
 *      Right  → /accused     (Accused)
 * 2. Scroll down for Key Figures (KPIs), Dual Desk Snapshot, Case Blogs,
 *    Selected Matters ledger, Est. 2018 overview, and Consultation CTA.
 */
export default function HomePage() {
  const featuredMatters = siteContent.matters.slice(0, 4);

  return (
    <>
      {/* 01 // Pure Full-Viewport Interactive Three-Panel Logo Hero */}
      <section
        aria-label="Mhambrey & Co. Interactive Navigation Emblem"
        className="relative min-h-[calc(100svh-76px)] lg:min-h-[calc(100svh-100px)] w-full flex flex-col items-center justify-center bg-light-surface-container-lowest overflow-hidden border-b-2 border-light-primary px-gutter-md py-gutter-lg sm:p-6 lg:p-8"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ambient-dot-grid"
        />

        <div className="relative z-10 w-full flex items-center justify-center">
          <HeroTriptych panels={siteContent.triptychPanels} />
        </div>
      </section>

      {/* 02 // Small KPIs / Key Figures Strip */}
      <div className="overflow-x-clip">
        <ScrollZoom mode="section" intensity={0.8}>
          <KpiStrip items={siteContent.kpis} />
        </ScrollZoom>
      </div>

      {/* 03 // Dual Practice Snapshot (Complainant & Accused) */}
      <section className="overflow-x-clip bg-light-surface border-b-2 border-light-primary py-section-md lg:py-section-lg">
        <ScrollZoom mode="section" intensity={0.85}>
          <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-xl">
            <Reveal variant="up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b border-light-outline-variant pb-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                    Core Chambers
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                    Two Desks. One Standard.
                  </h2>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                  Bespoke representation under Adv. Ateet Mhambrey for both cyber fraud recovery (Complainant) and bank-account de-freezing &amp; lien removal (Accused).
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl items-stretch">
              {/* Complainant Card */}
              <Reveal variant="up" className="h-full">
                <article className="group h-full bg-light-surface-container-lowest border-2 border-light-primary p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                      <span className="font-mono text-label-sm uppercase tracking-wider text-light-accent">
                        Complainant Desk
                      </span>
                      <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                        Cyber Criminality
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      Cyber Fraud Recovery &amp; Return of Property
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Pre-court Return of Property petitions under Section 503 BNSS, 2023, post-order bank nodal execution, grievance escalations, and NCRP Money Restoration.
                    </p>
                    <ul className="border-t border-light-outline-variant pt-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm font-mono text-mono-md text-light-on-surface">
                      <li className="flex items-center gap-gutter-xs">
                        <span className="w-1.5 h-1.5 bg-light-primary inline-block shrink-0" aria-hidden="true" />
                        ROP (Section 503 BNSS)
                      </li>
                      <li className="flex items-center gap-gutter-xs">
                        <span className="w-1.5 h-1.5 bg-light-primary inline-block shrink-0" aria-hidden="true" />
                        IO Say &amp; APP NOC
                      </li>
                      <li className="flex items-center gap-gutter-xs">
                        <span className="w-1.5 h-1.5 bg-light-primary inline-block shrink-0" aria-hidden="true" />
                        CPGRAMS &amp; RBI Portal
                      </li>
                      <li className="flex items-center gap-gutter-xs">
                        <span className="w-1.5 h-1.5 bg-light-primary inline-block shrink-0" aria-hidden="true" />
                        NCRP Restoration Module
                      </li>
                    </ul>
                  </div>
                  <div className="border-t border-light-outline-variant pt-gutter-md">
                    <Link
                      href="/complainant"
                      className="inline-flex items-center gap-gutter-sm font-body text-label-lg uppercase tracking-wider text-light-primary hover:underline underline-offset-4 editorial-focus"
                    >
                      <span>Explore Complainant Desk</span>
                      <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>

              {/* Accused Card */}
              <Reveal variant="up" delay={100} className="h-full">
                <article className="group h-full bg-light-surface-container-lowest border-2 border-light-primary p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
                      <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface">
                        Accused Desk
                      </span>
                      <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                        General Criminal Law
                      </span>
                    </div>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      Account De-Freezing &amp; Lien Removal
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Planning &amp; recon, tactical execution with police stations, bank nodal officers, and Dy SP / ACP grievance officers, and closure under Section 106 BNSS, 2023.
                    </p>
                    <ul className="border-t border-light-outline-variant pt-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm font-mono text-mono-md text-light-on-surface">
                      <li className="flex items-center gap-gutter-xs">
                        <span className="w-1.5 h-1.5 bg-light-primary inline-block shrink-0" aria-hidden="true" />
                        De-Freeze (Section 106)
                      </li>
                      <li className="flex items-center gap-gutter-xs">
                        <span className="w-1.5 h-1.5 bg-light-primary inline-block shrink-0" aria-hidden="true" />
                        Dy SP / ACP Liaison
                      </li>
                      <li className="flex items-center gap-gutter-xs">
                        <span className="w-1.5 h-1.5 bg-light-primary inline-block shrink-0" aria-hidden="true" />
                        CPGRAMS &amp; RBI Portal
                      </li>
                      <li className="flex items-center gap-gutter-xs">
                        <span className="w-1.5 h-1.5 bg-light-primary inline-block shrink-0" aria-hidden="true" />
                        APP &amp; IO Closure NOC
                      </li>
                    </ul>
                  </div>
                  <div className="border-t border-light-outline-variant pt-gutter-md">
                    <Link
                      href="/accused"
                      className="inline-flex items-center gap-gutter-sm font-body text-label-lg uppercase tracking-wider text-light-primary hover:underline underline-offset-4 editorial-focus"
                    >
                      <span>Explore Accused Desk</span>
                      <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" className="transition-transform duration-150 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            </div>
          </div>
        </ScrollZoom>
      </section>

      {/* 04 // Small Case Blogs & Legal Analysis */}
      <ScrollZoom mode="section" intensity={0.8}>
        <CaseBlogsSection
          eyebrow={siteContent.caseBlogsSection.eyebrow}
          heading={siteContent.caseBlogsSection.heading}
          intro={siteContent.caseBlogsSection.intro}
          posts={siteContent.caseBlogs}
        />
      </ScrollZoom>

      {/* 05 // Selected Matters Ledger (Inverted Dark Charcoal Band) */}
      <section
        id="matters"
        className="overflow-x-clip bg-dark-surface text-dark-on-surface py-section-md lg:py-section-lg border-b-2 border-light-primary"
      >
        <ScrollZoom mode="section" intensity={0.9}>
          <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-xl">
            <Reveal variant="up">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm uppercase tracking-wider text-dark-on-surface-variant">
                    {siteContent.mattersSection.eyebrow}
                  </span>
                  <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
                    {siteContent.mattersSection.heading}
                  </h2>
                </div>

                <Link
                  href="/matters"
                  className="group inline-flex items-center gap-gutter-xs font-mono text-label-sm uppercase tracking-wider text-dark-on-surface hover:underline underline-offset-4 editorial-focus-dark"
                >
                  <span>View Full Ledger</span>
                  <ArrowRight
                    size={14}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </Reveal>

            <Reveal variant="up" delay={80}>
              <MattersLedger matters={featuredMatters} />
            </Reveal>
          </div>
        </ScrollZoom>
      </section>

      {/* 06 // Request Consultation Band */}
      <section className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <Reveal variant="up" className="lg:col-span-7 flex flex-col gap-gutter-md">
            <span className="font-mono text-label-sm uppercase tracking-wider text-light-accent">
              Mhambrey &amp; Co. — Est. {siteContent.brand.established}
            </span>
            <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
              Schedule a Confidential Consultation.
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
              Do not transmit sensitive case files or account credentials prior to conflict clearance. Reach out to our chambers to initiate review for complainant recovery or criminal defense.
            </p>
          </Reveal>

          <Reveal variant="up" delay={100} className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-gutter-md">
            <Link
              href="/intake"
              className="group w-full inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary-container border-2 border-light-primary px-gutter-xl py-gutter-md rounded-none uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-lowest hover:text-light-primary editorial-focus"
            >
              <span className="font-body text-label-lg">Request Consultation</span>
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/about"
              className="w-full inline-flex items-center justify-center bg-light-surface-container-lowest text-light-primary border-2 border-light-primary px-gutter-xl py-gutter-md rounded-none uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-light-primary hover:text-light-on-primary-container editorial-focus"
            >
              <span className="font-body text-label-lg">About Our Chambers</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
