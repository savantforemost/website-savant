"use client";

import Link from "next/link";
import { useState } from "react";
import { GetAppButton } from "@/components/providers/GetAppModalProvider";
import { ArrowRightIcon, CloseIcon, MenuIcon } from "@/components/ui/Icons";
import { DESKTOP_NAV_LINKS, MOBILE_NAV_LINKS } from "@/data/landing";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-transparent bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex h-18 max-w-360 items-center justify-between px-6 md:h-23 md:px-30">
        <Link
          href="/"
          className="text-[32px] font-medium leading-8.75 tracking-[-0.04em] text-ink"
        >
          savant<span className="text-brand">.</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {DESKTOP_NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="body-small font-medium text-secondary transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <GetAppButton variant="dark" />
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileMenuOpen}
          className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-surface text-ink transition-colors hover:bg-border-subtle lg:hidden"
        >
          <MenuIcon />
        </button>
      </div>

      {/* Mobile Navigation Drawer matching Figma 32:30625 */}
      {mobileMenuOpen ? (
        <div
          className="animate-backdrop-in fixed inset-0 z-50 bg-ink-deep/40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="animate-drawer-down flex flex-col gap-5 bg-white px-6 pb-7 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex h-18 items-center justify-between gap-3">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-[30px] font-medium leading-8 tracking-[-0.04em] text-ink"
              >
                savant<span className="text-brand">.</span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="flex size-11 cursor-pointer items-center justify-center rounded-full bg-surface text-ink transition-colors hover:bg-border-subtle"
              >
                <CloseIcon />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col">
              {MOBILE_NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex h-15 items-center justify-between border-b border-border-subtle text-[17px] font-medium leading-6.25 text-ink transition-colors hover:text-brand"
                >
                  <span>{item.label}</span>
                  <ArrowRightIcon className="size-4.5 text-secondary" />
                </a>
              ))}
            </nav>

            <GetAppButton
              variant="primary"
              className="w-full"
              onAfterClick={() => setMobileMenuOpen(false)}
            />
          </div>
        </div>
      ) : null}
    </header>
  );
}
