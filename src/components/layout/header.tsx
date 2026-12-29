"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { siteContent } from "@/data/site-content";
import { ScrollProgress } from "@/components/ui/scroll-progress";

const navItems = [
  { href: "/complainant", label: "Complainant", meta: "Cyber Criminality" },
  { href: "/accused", label: "Accused", meta: "Criminal Defense" },
  { href: "/partners", label: "Our Team", meta: "Trial & Cyber Counsel" },
  { href: "/about", label: "About Us", meta: "Est. 2018 Chambers" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close drawer on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Lock background scroll & support Escape key when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b-2 border-light-primary">
      <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin py-gutter-sm lg:py-3 flex items-center justify-between gap-gutter-md">
        {/* Top-Left Brand Logo (fluid sizing across 320px → 1920px) */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          aria-label={siteContent.brand.name}
          className="inline-flex items-center editorial-focus shrink-0 py-0.5"
        >
          <Image
            src="/images/logo.png"
            alt={`${siteContent.brand.name} — Advocates & Legal Consultants`}
            width={2010}
            height={1108}
            priority
            className="h-12 sm:h-14 lg:h-[74px] w-auto object-contain block mix-blend-multiply brightness-[1.04] contrast-[1.04]"
          />
        </Link>

        {/* Desktop Center Navigation (shown at lg: 1024px+ to prevent tablet collisions) */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-gutter-xl">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`font-body text-label-lg uppercase tracking-wider text-light-on-surface underline-offset-4 editorial-focus transition-colors duration-state-change ease-state-change whitespace-nowrap ${
                  isActive ? "underline decoration-2" : "hover:underline"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: CTA + Editorial Monochrome Hamburger Button */}
        <div className="flex items-center gap-gutter-sm sm:gap-gutter-md shrink-0">
          <Link
            href="/intake"
            className="hidden sm:inline-flex items-center justify-center bg-light-primary text-light-on-primary-container border-2 border-light-primary px-gutter-md lg:px-gutter-xl py-gutter-sm lg:py-3 rounded-none uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-lowest hover:text-light-primary editorial-focus whitespace-nowrap"
          >
            <span className="font-body text-label-lg">Request Consultation</span>
          </Link>

          {/* Design-system 0px-radius 2px-bordered architectural hamburger icon (mobile & tablet) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`lg:hidden group inline-flex items-center justify-center w-11 h-11 rounded-none border-2 border-light-primary transition-colors duration-state-change ease-state-change editorial-focus ${
              mobileOpen
                ? "bg-light-primary text-light-on-primary-container"
                : "bg-light-surface-container-lowest text-light-primary hover:bg-light-primary hover:text-light-on-primary-container"
            }`}
          >
            <span className="relative w-5 h-3.5 flex flex-col justify-between" aria-hidden="true">
              <span
                className={`block w-full h-[2px] bg-current transition-transform duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] origin-center ${
                  mobileOpen ? "translate-y-[6px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[2px] bg-current transition-all duration-[140ms] ease-out ml-auto ${
                  mobileOpen ? "w-0 opacity-0" : "w-4 group-hover:w-full opacity-100"
                }`}
              />
              <span
                className={`block w-full h-[2px] bg-current transition-transform duration-[180ms] ease-[cubic-bezier(0.2,0,0,1)] origin-center ${
                  mobileOpen ? "-translate-y-[6px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Editorial Monochrome Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <>
          {/* Flat dark scrim (no blur/shadows per design system) */}
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden fixed inset-x-0 top-full h-screen bg-light-scrim/40 z-30"
          />

          <nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            className="lg:hidden absolute inset-x-0 top-full z-40 bg-light-surface-container-lowest border-b-2 border-light-primary max-h-[calc(100svh-76px)] overflow-y-auto animate-editorial-panel"
          >
            <div className="max-w-editorial mx-auto px-page-margin-mobile py-gutter-md flex flex-col">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm mb-gutter-xs">
                <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                  Navigation
                </span>
                <span className="font-mono text-label-sm uppercase tracking-wider text-light-outline">
                  Est. {siteContent.brand.established}
                </span>
              </div>

              <div className="flex flex-col divide-y divide-light-outline-variant">
                {navItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="group py-gutter-md flex items-center justify-between gap-gutter-md editorial-focus transition-colors duration-state-change hover:bg-light-surface-container-low px-gutter-xs -mx-gutter-xs"
                    >
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                          {item.meta}
                        </span>
                        <span
                          className={`font-headline text-headline-md leading-tight ${
                            isActive
                              ? "text-light-primary underline decoration-2 underline-offset-4"
                              : "text-light-on-surface"
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-gutter-sm shrink-0">
                        {isActive && (
                          <span
                            className="w-2 h-2 bg-light-accent inline-block"
                            aria-hidden="true"
                          />
                        )}
                        <ArrowRight
                          size={18}
                          strokeWidth={1.75}
                          aria-hidden="true"
                          className="text-light-primary transition-transform duration-state-change group-hover:translate-x-1"
                        />
                      </div>
                    </Link>
                  );
                })}
              </div>

              <div className="border-t-2 border-light-primary mt-gutter-md pt-gutter-md pb-gutter-xs flex flex-col gap-gutter-sm">
                <Link
                  href="/intake"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-between bg-light-primary text-light-on-primary-container border-2 border-light-primary px-gutter-lg py-gutter-md rounded-none font-body text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-lowest hover:text-light-primary editorial-focus"
                >
                  <span>Request Consultation</span>
                  <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
                </Link>

                <Link
                  href="/matters"
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-between bg-light-surface text-light-on-surface border border-light-outline-variant px-gutter-lg py-gutter-sm rounded-none font-mono text-label-sm uppercase tracking-wider transition-colors duration-state-change hover:border-light-primary editorial-focus"
                >
                  <span>Selected Matters Ledger</span>
                  <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </nav>
        </>
      )}
      <ScrollProgress />
    </header>
  );
}
