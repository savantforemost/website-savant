import type { ReactNode } from "react";
import { ArrowRightIcon } from "./Icons";

export type ButtonVariant = "primary" | "dark" | "light";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-deep",
  dark: "bg-ink text-white hover:bg-ink-deep",
  light: "bg-white text-ink hover:bg-surface",
};

interface ActionButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
}

/**
 * Pill CTA button matching the Figma Web / Button variants (52px height, 28px radius).
 */
export function ActionButton({
  children,
  variant = "primary",
  href,
  onClick,
  className = "",
  type = "button",
}: ActionButtonProps) {
  const baseClasses = `inline-flex h-13 items-center justify-center gap-3 rounded-[28px] px-5.5 body-base font-medium transition-colors cursor-pointer ${VARIANT_CLASSES[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={baseClasses}>
        <span>{children}</span>
        <ArrowRightIcon />
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses}>
      <span>{children}</span>
      <ArrowRightIcon />
    </button>
  );
}
