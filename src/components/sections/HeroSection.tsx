import Image from "next/image";
import { GetAppButton } from "@/components/providers/GetAppModalProvider";

export function HeroSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-360 grid-cols-1 items-center gap-12 px-6 pt-10 pb-16 md:px-30 md:pt-17.5 md:pb-20.5 lg:grid-cols-[510fr_626fr] lg:gap-16">
        {/* Left copy column */}
        <div className="animate-hero-up flex max-w-127.5 flex-col gap-6">
          <div className="flex flex-col gap-5">
            <span className="inline-flex w-fit items-center rounded-2xl border border-border px-2.5 py-1 label-pill uppercase text-secondary">
              HOME SERVICES, MADE SIMPLE
            </span>
            <h1 className="display-hero text-ink">
              Trusted help.
              <br />
              Right around
              <br />
              the corner.
            </h1>
          </div>

          <div className="flex max-w-122.5 flex-col gap-5">
            <p className="body-lead text-secondary">
              Find skilled workers near you, explain what needs doing, and
              compare offers before you choose who to hire.
            </p>
            <div className="flex flex-wrap items-center gap-4.5">
              <GetAppButton variant="primary" />
              <a
                href="#how-it-works"
                className="body-base font-medium text-brand transition-colors hover:text-deep"
              >
                See how it works
              </a>
            </div>
          </div>
        </div>

        {/* Right product composition matching Figma 32:29561 */}
        <div
          style={{ animationDelay: "120ms" }}
          className="animate-hero-up relative flex min-h-115 items-center justify-center overflow-hidden rounded-[28px] bg-linear-[127deg] from-lavender-soft to-brand-tint p-6 md:min-h-140 md:p-8"
        >
          <div
            className="pointer-events-none absolute top-1/2 left-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/95 md:size-107.5"
            aria-hidden="true"
          />

          <div className="relative z-10 flex w-full items-center justify-center md:justify-end">
            <Image
              src="/images/photos/hero-worker.png"
              width={254}
              height={320}
              priority
              alt="Skilled worker portrait"
              className="hidden h-auto w-56 rounded-3xl object-cover shadow-lg transition-transform duration-500 ease-out hover:-translate-y-1 sm:block md:absolute md:top-0 md:left-0 md:w-63.5"
            />

            <Image
              src="/images/devices/hero-home.png"
              width={371}
              height={612}
              priority
              alt="Savant mobile app home screen"
              className="relative z-10 h-auto w-72 drop-shadow-2xl transition-transform duration-500 ease-out hover:-translate-y-1 md:-mb-18 md:w-92.75"
            />
          </div>

          {/* Floating trust card matching Figma 32:29569 */}
          <div className="animate-float-gentle absolute bottom-6 left-5 z-20 flex w-60 flex-col gap-2 rounded-[20px] bg-white p-4 shadow-[0_12px_26px_rgba(46,31,128,0.12)] md:bottom-7 md:left-4.5 md:w-63">
            <div className="flex items-center gap-2">
              <Image
                src="/svg/icons/shield-sm.svg"
                width={20}
                height={20}
                alt=""
              />
              <span className="body-small font-medium text-brand">
                ID Checked
              </span>
            </div>
            <p className="text-[17px] font-medium leading-6.25 text-ink">
              Know who you’re hiring.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
