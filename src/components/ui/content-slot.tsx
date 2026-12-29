import React from "react";

interface ContentSlotProps {
  value?: string;
  placeholder: string;
  tone?: "light" | "dark";
  variant?: "inline" | "heading" | "block" | "line";
  className?: string;
  minHeightClass?: string;
  as?: "span" | "p" | "h1" | "h2" | "h3" | "div";
}

/**
 * Renders real text when provided in `src/data/site-content.ts`,
 * or a restrained monochrome blank slot preserving exact editorial layout.
 */
export function ContentSlot({
  value,
  placeholder,
  tone = "light",
  variant = "inline",
  className = "",
  minHeightClass = "",
  as: Tag = "span",
}: ContentSlotProps) {
  const trimmed = value?.trim();

  if (trimmed) {
    return <Tag className={className}>{trimmed}</Tag>;
  }

  const borderColor =
    tone === "dark" ? "border-dark-outline-variant" : "border-light-outline-variant";
  const textColor =
    tone === "dark" ? "text-dark-outline" : "text-light-outline";
  const surfaceBg =
    tone === "dark" ? "bg-dark-surface-container-low/50" : "bg-light-surface-container-low/60";

  if (variant === "block") {
    return (
      <div
        data-content-slot={placeholder}
        className={`w-full border border-dashed ${borderColor} ${surfaceBg} px-gutter-md py-gutter-md flex items-center ${minHeightClass} ${className}`}
      >
        <span className={`font-mono text-label-sm uppercase tracking-wider ${textColor}`}>
          [{placeholder}]
        </span>
      </div>
    );
  }

  if (variant === "heading") {
    return (
      <Tag
        data-content-slot={placeholder}
        className={`block border-b border-dashed ${borderColor} pb-gutter-xs ${minHeightClass} ${className}`}
      >
        <span className={`font-mono text-label-sm uppercase tracking-wider ${textColor}`}>
          [{placeholder}]
        </span>
      </Tag>
    );
  }

  if (variant === "line") {
    return (
      <Tag
        data-content-slot={placeholder}
        className={`inline-flex items-center border-b border-dashed ${borderColor} min-w-0 max-w-full sm:min-w-[120px] pb-px break-words ${className}`}
      >
        <span className={`font-mono text-label-sm uppercase tracking-wider ${textColor}`}>
          [{placeholder}]
        </span>
      </Tag>
    );
  }

  return (
    <Tag
      data-content-slot={placeholder}
      className={`font-mono text-label-sm uppercase tracking-wider ${textColor} ${className}`}
    >
      [{placeholder}]
    </Tag>
  );
}
