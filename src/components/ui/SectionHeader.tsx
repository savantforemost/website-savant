interface SectionHeaderProps {
  label: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  headingVariant?: "section" | "lg";
  className?: string;
}

/**
 * Shared section intro block matching Figma's bordered pill eyebrow, heading, and description.
 */
export function SectionHeader({
  label,
  heading,
  description,
  align = "left",
  theme = "light",
  headingVariant = "section",
  className = "",
}: SectionHeaderProps) {
  const isCentered = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`flex flex-col gap-3 ${
        isCentered ? "mx-auto max-w-175 items-center text-center" : "max-w-170 items-start"
      } ${className}`}
    >
      <span
        className={`inline-flex items-center rounded-2xl border px-2.5 py-1 label-pill uppercase ${
          isDark
            ? "border-border-pill-dark text-muted-dark"
            : "border-border text-secondary"
        }`}
      >
        {label}
      </span>
      <h2
        className={`whitespace-pre-line ${
          headingVariant === "lg" ? "heading-lg" : "heading-section"
        } ${isDark ? "text-white" : "text-ink"}`}
      >
        {heading}
      </h2>
      {description ? (
        <p
          className={`body-large ${
            isDark ? "text-muted-dark" : "text-secondary"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
