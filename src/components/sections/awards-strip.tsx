import React from "react";
import type { AwardItem } from "@/data/site-content";
import { ContentSlot } from "@/components/ui/content-slot";
import { Reveal } from "@/components/ui/reveal";

interface AwardsStripProps {
  eyebrow: string;
  heading: string;
  intro?: string;
  items: AwardItem[];
}

/**
 * Calm indexed Recognitions & Directories ledger (restrained alternative
 * to a continuously spinning drum-roll ticker).
 */
export function AwardsStrip({ eyebrow, heading, intro, items }: AwardsStripProps) {
  return (
    <section
      id="recognitions"
      className="bg-light-surface border-b-2 border-light-primary py-section-md lg:py-section-lg"
    >
      <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-xl">
        <Reveal variant="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b border-light-outline-variant pb-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                {eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                {heading}
              </h2>
            </div>
            <div className="w-full md:max-w-sm">
              <ContentSlot
                value={intro}
                placeholder="Directory & Ranking Note"
                variant="line"
                className="font-body text-body-md text-light-on-surface-variant"
              />
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t-2 border-light-primary divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant border-b border-light-outline-variant">
          {items.map((award, idx) => (
            <Reveal
              key={award.id}
              delay={idx * 65}
              variant="up"
              className="h-full"
            >
              <article className="h-full p-gutter-lg flex flex-col justify-between gap-gutter-lg transition-colors duration-200 hover:bg-light-surface-container-lowest">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                    {award.index}
                  </span>
                  <ContentSlot
                    value={award.year}
                    placeholder="Year"
                    className="font-mono text-label-sm text-light-on-surface-variant"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <ContentSlot
                    value={award.body}
                    placeholder="Directory / Organization"
                    variant="heading"
                    as="h3"
                    className="font-headline text-title-lg text-light-on-surface"
                  />
                  <ContentSlot
                    value={award.recognition}
                    placeholder="Ranking / Honor"
                    variant="line"
                    className="font-body text-body-md text-light-on-surface-variant"
                  />
                </div>

                <div className="pt-gutter-sm border-t border-light-outline-variant">
                  <ContentSlot
                    value={award.practice}
                    placeholder="Practice Category"
                    className="font-mono text-label-sm uppercase text-light-outline"
                  />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
