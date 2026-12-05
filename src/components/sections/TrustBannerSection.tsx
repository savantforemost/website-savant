import Image from "next/image";
import { ActionButton } from "@/components/ui/ActionButton";
import { Reveal } from "@/components/ui/Reveal";

export function TrustBannerSection() {
  return (
    <section id="safety" className="bg-white">
      <div className="mx-auto max-w-360 px-6 pb-11.5 md:px-30">
        <Reveal>
          <div className="relative overflow-hidden rounded-[26px] bg-linear-[127deg] from-brand to-light px-7 py-9 md:px-11 md:py-10">
          {/* Concentric decorative rings from Figma 32:29578–32:29582 */}
          <div
            className="pointer-events-none absolute top-1/2 -right-24 hidden -translate-y-1/2 md:block"
            aria-hidden="true"
          >
            {[210, 305, 400, 495, 590].map((size) => (
              <div
                key={size}
                style={{ width: size, height: size }}
                className="absolute top-1/2 right-10 -translate-y-1/2 rounded-full border border-white/15"
              />
            ))}
          </div>

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="flex max-w-175 flex-col items-start gap-3">
              <span className="label-pill uppercase text-white/90">
                A BETTER WAY TO HIRE
              </span>
              <h2 className="display-banner text-white">
                Know who’s coming
                <br />
                to your door.
              </h2>
              <p className="text-[17px] leading-6.25 text-white/90">
                Explore worker profiles and identity-check details before you
                decide.
              </p>
              <div className="pt-2">
                <ActionButton variant="light" href="#find-workers">
                  Explore workers
                </ActionButton>
              </div>
            </div>

            <div className="shrink-0 self-center lg:self-auto">
              <Image
                src="/svg/identity-verified.svg"
                width={285}
                height={244}
                alt="Identity verified illustration"
                className="h-auto w-56 md:w-71.25"
              />
            </div>
          </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
