import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CaseBlogPost } from "@/data/site-content";
import { Reveal } from "@/components/ui/reveal";

interface CaseBlogsSectionProps {
  eyebrow: string;
  heading: string;
  intro: string;
  posts: CaseBlogPost[];
}

/**
 * Editorial Case Blogs & Notes grid showcasing short legal analyses
 * across cyber recovery, bank account defreezing, and criminal defense.
 */
export function CaseBlogsSection({
  eyebrow,
  heading,
  intro,
  posts,
}: CaseBlogsSectionProps) {
  return (
    <section
      id="case-blogs"
      className="overflow-x-clip bg-light-surface-container-lowest border-b-2 border-light-primary py-section-md lg:py-section-lg"
    >
      <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-xl">
        <Reveal variant="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b border-light-outline-variant pb-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm uppercase tracking-wider text-light-accent">
                {eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                {heading}
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              {intro}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
          {posts.map((post, idx) => (
            <Reveal key={post.id} delay={idx * 75} variant="up" className="h-full">
              <Link href={post.href} className="group block h-full editorial-focus">
                <article className="h-full border border-light-outline-variant border-t-2 border-t-light-primary bg-light-surface p-gutter-lg flex flex-col justify-between gap-gutter-lg transition-colors duration-200 hover:border-light-primary hover:bg-light-surface-container-lowest">
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                      <span className="border border-light-outline-variant bg-light-surface-container-lowest px-gutter-sm py-gutter-xs font-mono text-label-sm uppercase tracking-wider text-light-on-surface">
                        {post.tag}
                      </span>
                      <span className="font-mono text-label-sm text-light-on-surface-variant">
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="font-headline text-headline-md text-light-on-surface leading-snug group-hover:underline underline-offset-4">
                      {post.title}
                    </h3>

                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
                    <p className="font-mono text-label-sm text-light-on-surface-variant">
                      {post.takeaway}
                    </p>
                    <div className="flex items-center justify-between pt-gutter-xs">
                      <span className="font-body text-label-lg uppercase tracking-wider text-light-primary">
                        Read Case Note
                      </span>
                      <ArrowRight
                        size={15}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="text-light-primary transition-transform duration-150 group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
