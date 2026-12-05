interface PhotoPlaceholderProps {
  label: string;
  className?: string;
  variant?: "light" | "dark";
}

/**
 * Clean container placeholder for photography assets to be added later.
 */
export function PhotoPlaceholder({
  label,
  className = "",
  variant = "light",
}: PhotoPlaceholderProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 border border-dashed text-center ${
        isDark
          ? "border-border-pill-dark bg-white/5 text-muted-dark"
          : "border-border bg-lavender/45 text-secondary"
      } ${className}`}
    >
      <span
        className={`inline-flex size-8 items-center justify-center rounded-full text-xs font-medium ${
          isDark ? "bg-white/10 text-white" : "bg-white text-brand"
        }`}
        aria-hidden="true"
      >
        IMG
      </span>
      <span className="max-w-44 px-3 text-xs font-medium leading-4.5">
        {label}
      </span>
    </div>
  );
}

interface DeviceMockupPlaceholderProps {
  screenName: string;
  caption?: string;
  className?: string;
  theme?: "light" | "dark";
}

/**
 * Clean iPhone 13PM device frame placeholder matching Figma's Device 13PM slots.
 */
export function DeviceMockupPlaceholder({
  screenName,
  caption,
  className = "",
  theme = "light",
}: DeviceMockupPlaceholderProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={`relative flex flex-col overflow-hidden rounded-[36px] border-[6px] shadow-[0_18px_40px_rgba(23,23,33,0.14)] ${
        isDark
          ? "border-border-pill-dark bg-ink-deep text-white"
          : "border-ink bg-white text-ink"
      } ${className}`}
      aria-label={`${screenName} mobile screen placeholder`}
    >
      <div className="flex justify-center pt-2.5 pb-2">
        <span
          className={`h-4 w-20 rounded-full ${
            isDark ? "bg-border-dark" : "bg-ink"
          }`}
        />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-2 px-4 pb-6 text-center">
        <span className="rounded-full bg-lavender px-2.5 py-0.5 text-[11px] font-medium text-brand">
          Device 13PM
        </span>
        <p className="text-sm font-medium leading-5">{screenName}</p>
        {caption ? (
          <p
            className={`text-xs leading-4.5 ${
              isDark ? "text-muted-dark" : "text-secondary"
            }`}
          >
            {caption}
          </p>
        ) : null}
      </div>
    </div>
  );
}
