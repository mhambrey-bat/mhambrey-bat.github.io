import React from "react";
import type { Metadata } from "next";
import { siteContent } from "@/data/site-content";
import { PageHeader } from "@/components/sections/page-header";
import { IntakeForm } from "@/components/sections/intake-form";
import { ContentSlot } from "@/components/ui/content-slot";

export const metadata: Metadata = {
  title: "Request Consultation",
};

export default function IntakePage() {
  return (
    <>
      <PageHeader
        eyebrow={siteContent.intake.eyebrow}
        title={siteContent.intake.heading}
        description={siteContent.intake.notice}
        accentEyebrow
        metaTag="CONFLICT CLEARANCE"
      />

      <section className="bg-light-surface py-section-md lg:py-section-lg">
        <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7">
            <IntakeForm />
          </div>

          <aside className="lg:col-span-5 flex flex-col gap-gutter-lg">
            {/* Direct Partner Line Card */}
            <div className="bg-light-surface-container-lowest border-2 border-light-primary p-gutter-xl flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-sm">
                <span className="font-mono text-label-sm uppercase text-light-on-surface">
                  {siteContent.intake.directLineLabel}
                </span>
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                    General Counsel Desk
                  </span>
                  <ContentSlot
                    value={siteContent.intake.phone}
                    placeholder="Primary Telephone"
                    variant="line"
                    className="font-mono text-title-lg text-light-on-surface"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs pt-gutter-xs">
                  <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                    Intake Email
                  </span>
                  <ContentSlot
                    value={siteContent.intake.email}
                    placeholder="Intake Email Address"
                    variant="line"
                    className="font-mono text-mono-md text-light-on-surface"
                  />
                </div>
              </div>

              <div className="border-t border-light-outline-variant pt-gutter-md">
                <ContentSlot
                  value={siteContent.intake.responseNote}
                  placeholder="Response Window / SLA Note"
                  variant="line"
                  className="font-body text-body-md text-light-on-surface-variant"
                />
              </div>
            </div>

            {/* Office Cards */}
            {siteContent.offices.map((office, idx) => (
              <div
                key={office.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant border-t-2 border-t-light-primary p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="font-mono text-label-sm uppercase text-light-on-surface">
                  <ContentSlot
                    value={office.city}
                    placeholder={`Office 0${idx + 1} Location`}
                  />
                </span>
                <ContentSlot
                  value={office.addressLine1}
                  placeholder="Street Address Line 1"
                  variant="line"
                  className="font-body text-body-md text-light-on-surface-variant"
                />
                <ContentSlot
                  value={office.addressLine2}
                  placeholder="City / State / Postal Code"
                  variant="line"
                  className="font-body text-body-md text-light-on-surface-variant"
                />
                <div className="border-t border-light-outline-variant pt-gutter-sm mt-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm">
                  <ContentSlot
                    value={office.phone}
                    placeholder="Office Phone"
                    className="font-mono text-label-sm text-light-on-surface-variant"
                  />
                  <ContentSlot
                    value={office.hours}
                    placeholder="Office Hours"
                    className="font-mono text-label-sm text-light-on-surface-variant"
                  />
                </div>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
