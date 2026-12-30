"use client";

import React from "react";
import Link from "next/link";
import { siteContent } from "@/data/site-content";

export function Footer() {
  const office = siteContent.offices[0];

  return (
    <footer className="bg-light-surface border-t-2 border-light-primary py-section-md">
      <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
          <Link href="/" className="flex items-center gap-gutter-sm editorial-focus">
            <span className="w-2.5 h-2.5 bg-light-primary inline-block" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-headline text-title-lg text-light-on-surface leading-tight">
                {siteContent.brand.name}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-light-on-surface-variant">
                {siteContent.brand.subtitle}
              </span>
            </div>
          </Link>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-gutter-lg">
            <Link
              href="/complainant"
              className="font-body text-label-lg uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 editorial-focus"
            >
              Complainant
            </Link>
            <Link
              href="/accused"
              className="font-body text-label-lg uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 editorial-focus"
            >
              Accused
            </Link>
            <Link
              href="/partners"
              className="font-body text-label-lg uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 editorial-focus"
            >
              Our Team
            </Link>
            <Link
              href="/about"
              className="font-body text-label-lg uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 editorial-focus"
            >
              About Us
            </Link>
            <Link
              href="/intake"
              className="font-body text-label-lg uppercase tracking-wider text-light-on-surface-variant hover:text-light-primary hover:underline underline-offset-4 editorial-focus"
            >
              Request Consultation
            </Link>
          </nav>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-start">
          {office && (
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm uppercase text-light-on-surface">
                {office.city}
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {office.addressLine1}
                <br />
                {office.addressLine2}
              </p>
            </div>
          )}

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm uppercase text-light-on-surface">
              Direct Contact
            </span>
            <p className="font-mono text-body-md text-light-on-surface-variant tabular-nums">
              Mobile: {siteContent.intake.phone}
              <br />
              {siteContent.intake.email}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-xs md:text-right">
            <span className="font-mono text-label-sm uppercase text-light-on-surface">
              {siteContent.footer.disclaimerLabel}
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {siteContent.footer.disclaimerText}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              © {siteContent.footer.copyrightYear} {siteContent.brand.legalName} — Est. {siteContent.brand.established}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
