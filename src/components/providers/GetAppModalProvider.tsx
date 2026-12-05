"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { ActionButton, type ButtonVariant } from "@/components/ui/ActionButton";
import { CloseIcon } from "@/components/ui/Icons";

interface GetAppModalContextValue {
  openModal: (scrollToSection?: boolean) => void;
}

const GetAppModalContext = createContext<GetAppModalContextValue | null>(null);

export function useGetAppModal() {
  const ctx = useContext(GetAppModalContext);
  if (!ctx) {
    throw new Error("useGetAppModal must be used within GetAppModalProvider");
  }
  return ctx;
}

interface GetAppButtonProps {
  children?: ReactNode;
  variant?: ButtonVariant;
  scrollToDownload?: boolean;
  className?: string;
  onAfterClick?: () => void;
}

/**
 * Interactive trigger for all "Get the app" CTAs across the landing page.
 */
export function GetAppButton({
  children = "Get the app",
  variant = "primary",
  scrollToDownload = true,
  className = "",
  onAfterClick,
}: GetAppButtonProps) {
  const { openModal } = useGetAppModal();

  const handleClick = () => {
    onAfterClick?.();
    openModal(scrollToDownload);
  };

  return (
    <ActionButton variant={variant} onClick={handleClick} className={className}>
      {children}
    </ActionButton>
  );
}

export function GetAppModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback((scrollToSection = true) => {
    if (scrollToSection && typeof document !== "undefined") {
      document
        .getElementById("get-the-app")
        ?.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <GetAppModalContext.Provider value={{ openModal }}>
      {children}
      {isOpen ? (
        <div
          className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-ink-deep/65 px-5 backdrop-blur-xs"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="get-app-modal-title"
        >
          <div
            className="animate-modal-in relative w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close download modal"
              className="absolute top-5 right-5 flex size-10 cursor-pointer items-center justify-center rounded-full bg-surface text-ink transition-colors hover:bg-border-subtle"
            >
              <CloseIcon className="size-5" />
            </button>

            <span className="inline-flex rounded-2xl border border-border px-2.5 py-1 label-pill uppercase text-secondary">
              SAVANT MOBILE APP
            </span>
            <h3
              id="get-app-modal-title"
              className="mt-4 heading-3 text-ink"
            >
              App download coming soon
            </h3>
            <p className="mt-2 body-base text-secondary">
              Store links and QR download destinations for iOS and Android are
              currently being finalized. Check back soon to download Savant.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-border-subtle bg-surface px-4 py-3 text-center">
                <p className="text-xs font-medium uppercase tracking-wider text-secondary">
                  iOS
                </p>
                <p className="mt-1 body-small font-medium text-ink">
                  App Store (Soon)
                </p>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-surface px-4 py-3 text-center">
                <p className="text-xs font-medium uppercase tracking-wider text-secondary">
                  Android
                </p>
                <p className="mt-1 body-small font-medium text-ink">
                  Google Play (Soon)
                </p>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <ActionButton variant="dark" onClick={closeModal} className="w-full">
                Got it
              </ActionButton>
            </div>
          </div>
        </div>
      ) : null}
    </GetAppModalContext.Provider>
  );
}
