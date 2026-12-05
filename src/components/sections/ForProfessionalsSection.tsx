import Image from "next/image";
import { GetAppButton } from "@/components/providers/GetAppModalProvider";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ForProfessionalsSection() {
  return (
    <section id="for-professionals" className="bg-white">
      <div className="mx-auto flex max-w-360 flex-col gap-9 px-6 py-16 md:px-30 md:py-19">
        <Reveal>
          <SectionHeader
            label="05 / EARN WITH SAVANT"
            heading="Good work deserves to be found."
            description="Bring your skills to people who need them. Build a profile, receive service requests and manage your work in one place."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Professional dashboard card */}
          <Reveal delay={60}>
            <article className="group flex flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-surface px-7.5 pt-6 transition-shadow duration-300 hover:shadow-md md:h-131.5">
              <div className="flex flex-col gap-2.5">
                <h3 className="heading-2 text-ink">Your work, in your hands.</h3>
                <p className="body-base text-secondary">
                  See requests and manage your offers without the back-and-forth.
                </p>
              </div>
              <div className="flex justify-center">
                <Image
                  src="/images/devices/work-dashboard.png"
                  width={262}
                  height={528}
                  alt="Your work dashboard screen for professionals in Savant app"
                  className="h-auto w-58 translate-y-12 transition-transform duration-500 ease-out group-hover:translate-y-10 md:w-65.5 md:translate-y-24 md:group-hover:translate-y-21"
                />
              </div>
            </article>
          </Reveal>

          {/* Professional portrait + CTA card */}
          <Reveal delay={140}>
            <article className="group flex flex-col overflow-hidden rounded-3xl bg-ink-deep md:h-131.5">
              <div className="h-64 w-full overflow-hidden md:h-80.5">
                <Image
                  src="/images/photos/pro-portrait.png"
                  width={588}
                  height={322}
                  alt="Skilled professional at work"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col items-start justify-center gap-3 px-7.5 py-7">
                <h3 className="heading-2 text-white">
                  Turn your skill into opportunity.
                </h3>
                <p className="body-base text-muted-dark">
                  Set up your profile and let customers discover what you do.
                </p>
                <div className="pt-1">
                  <GetAppButton variant="light">
                    Become a professional
                  </GetAppButton>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
