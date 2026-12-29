import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { siteContent } from "@/data/site-content";
import { PageHeader } from "@/components/sections/page-header";
import { ContentSlot } from "@/components/ui/content-slot";

export const metadata: Metadata = {
  title: "Our Team",
};

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        eyebrow={siteContent.partnersSection.eyebrow}
        title="Our Team"
        description={siteContent.partnersSection.intro}
        descriptionPlaceholder="Chambers & Partner Leadership Overview"
        metaTag="TRIAL & CYBER COUNSEL"
      />

      {/* Full Partner Dossiers */}
      <section className="bg-light-surface border-b-2 border-light-primary">
        <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin divide-y-2 divide-light-primary">
          {siteContent.partners.map((partner, idx) => (
            <article
              key={partner.id}
              className="py-section-md lg:py-section-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
            >
              <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
                <div className="border-2 border-light-primary bg-light-surface-container-low overflow-hidden">
                  <Image
                    src={partner.image}
                    alt={partner.imageAlt}
                    width={600}
                    height={800}
                    className="w-full aspect-[3/4] object-cover block"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-light-outline-variant pt-gutter-xs">
                  <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                    PROFILE 0{idx + 1}
                  </span>
                  <ContentSlot
                    value={partner.email}
                    placeholder="Direct Email"
                    className="font-mono text-label-sm text-light-on-surface-variant"
                  />
                </div>
              </div>

              <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
                <header className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-md">
                  <ContentSlot
                    value={partner.roleEyebrow}
                    placeholder={`Role // Practice 0${idx + 1}`}
                    className="font-mono text-label-sm uppercase text-light-on-surface-variant"
                  />
                  <ContentSlot
                    value={partner.name}
                    placeholder={`Partner 0${idx + 1} Full Name`}
                    variant="heading"
                    as="h2"
                    className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface"
                  />
                </header>

                <ContentSlot
                  value={partner.fullBio || partner.shortBio}
                  placeholder="Full Biography & Trial Experience"
                  variant="block"
                  as="p"
                  minHeightClass="min-h-[140px]"
                  className="font-body text-body-md text-light-on-surface-variant"
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-lg border-t border-light-outline-variant pt-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm uppercase text-light-on-surface">
                      Bar Admissions
                    </span>
                    <ContentSlot
                      value={partner.admissions}
                      placeholder="Jurisdictions / Year"
                      variant="line"
                      className="font-body text-body-md text-light-on-surface-variant"
                    />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm uppercase text-light-on-surface">
                      Courts
                    </span>
                    <ContentSlot
                      value={partner.courts}
                      placeholder="Appearances"
                      variant="line"
                      className="font-body text-body-md text-light-on-surface-variant"
                    />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-label-sm uppercase text-light-on-surface">
                      Education
                    </span>
                    <ContentSlot
                      value={partner.education}
                      placeholder="Degrees / Institution"
                      variant="line"
                      className="font-body text-body-md text-light-on-surface-variant"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md">
                  <span className="font-mono text-label-sm uppercase text-light-on-surface">
                    Primary Focus
                  </span>
                  <div className="flex flex-wrap gap-gutter-sm">
                    {partner.focusAreas.map((focus, focusIdx) => (
                      <div
                        key={focusIdx}
                        className="border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-xs"
                      >
                        <ContentSlot
                          value={focus}
                          placeholder={`Focus 0${focusIdx + 1}`}
                          className="font-mono text-label-sm text-light-on-surface-variant"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Extended Counsel Roster */}
      <section className="bg-light-surface-container-lowest py-section-md">
        <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
              {siteContent.counselRoster.eyebrow}
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {siteContent.counselRoster.heading}
            </h2>
          </div>

          <div className="w-full overflow-x-auto border-t-2 border-light-primary">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-light-outline-variant">
                  <th
                    scope="col"
                    className="py-gutter-md pr-gutter-lg font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                  >
                    Name
                  </th>
                  <th
                    scope="col"
                    className="py-gutter-md pr-gutter-lg font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                  >
                    Designation
                  </th>
                  <th
                    scope="col"
                    className="py-gutter-md pr-gutter-lg font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                  >
                    Practice Group
                  </th>
                  <th
                    scope="col"
                    className="py-gutter-md font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant"
                  >
                    Admission
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {siteContent.counselRoster.entries.map((entry, idx) => (
                  <tr
                    key={entry.id}
                    className="hover:bg-light-surface-container-low transition-colors duration-state-change"
                  >
                    <td className="py-gutter-md pr-gutter-lg">
                      <ContentSlot
                        value={entry.name}
                        placeholder={`Counsel 0${idx + 1} Name`}
                        variant="line"
                        className="font-body text-title-md text-light-on-surface"
                      />
                    </td>
                    <td className="py-gutter-md pr-gutter-lg">
                      <ContentSlot
                        value={entry.role}
                        placeholder="Title"
                        variant="line"
                        className="font-body text-body-md text-light-on-surface-variant"
                      />
                    </td>
                    <td className="py-gutter-md pr-gutter-lg">
                      <ContentSlot
                        value={entry.practice}
                        placeholder="Practice Area"
                        variant="line"
                        className="font-mono text-mono-md text-light-on-surface-variant"
                      />
                    </td>
                    <td className="py-gutter-md">
                      <ContentSlot
                        value={entry.admission}
                        placeholder="Bar / Year"
                        variant="line"
                        className="font-mono text-mono-md text-light-on-surface-variant"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
