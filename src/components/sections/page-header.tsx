import React from "react";
import { ContentSlot } from "@/components/ui/content-slot";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  descriptionPlaceholder?: string;
  accentEyebrow?: boolean;
  metaTag?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  descriptionPlaceholder = "Page Overview Copy",
  accentEyebrow = false,
  metaTag,
}: PageHeaderProps) {
  return (
    <section className="bg-light-surface-container-lowest border-b-2 border-light-primary">
      <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin py-section-md flex flex-col gap-gutter-lg">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <span
            className={`font-mono text-label-sm uppercase tracking-wider ${
              accentEyebrow ? "text-light-accent" : "text-light-on-surface-variant"
            }`}
          >
            {eyebrow}
          </span>
          {metaTag && (
            <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
              {metaTag}
            </span>
          )}
        </div>

        <h1 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance max-w-4xl">
          {title}
        </h1>

        <div className="max-w-2xl">
          <ContentSlot
            value={description}
            placeholder={descriptionPlaceholder}
            variant="block"
            as="p"
            className="font-body text-body-lg text-light-on-surface-variant"
            minHeightClass="min-h-[60px]"
          />
        </div>
      </div>
    </section>
  );
}
