import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HOW_IT_WORKS_BENEFITS } from "@/data/landing";

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white">
      <div className="mx-auto flex max-w-360 flex-col gap-9 px-6 py-16 md:px-30 md:py-19">
        <Reveal>
          <SectionHeader
            label="01 / REQUEST HELP"
            heading="Tell us what needs doing."
            description="From a broken generator to an electrical fault, start with a simple request and find the right help near you."
          />
        </Reveal>

        {/* Feature / describe the job */}
        <Reveal>
          <div className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl bg-surface px-6 pt-8 md:px-13 md:pt-0 lg:h-107.5 lg:grid-cols-[440fr_550fr] lg:gap-14">
            <div className="order-2 flex justify-center self-end lg:order-1">
              <Image
                src="/images/devices/req-what-needs-doing.png"
                width={258}
                height={520}
                alt="Savant service request screen showing how to describe a job"
                className="h-auto w-56 translate-y-12 transition-transform duration-500 ease-out hover:translate-y-10 md:w-64.5 md:translate-y-26 md:hover:translate-y-24"
              />
            </div>

            <div className="order-1 flex flex-col gap-4.5 lg:order-2 lg:py-8">
              <h3 className="heading-card text-ink">
                A request in a few simple steps.
              </h3>
              <p className="body-large text-secondary">
                Choose a service, describe the problem and select a time and
                location that works for you.
              </p>
              <div className="grid grid-cols-1 gap-5 pt-1 sm:grid-cols-2 sm:gap-7">
                {HOW_IT_WORKS_BENEFITS.map((benefit) => (
                  <div key={benefit.id} className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <Image
                        src="/svg/icons/check.svg"
                        width={20}
                        height={20}
                        alt=""
                      />
                      <span className="body-base font-medium text-ink">
                        {benefit.title}
                      </span>
                    </div>
                    <p className="body-small text-secondary">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Compare offers & Direct booking */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal delay={60}>
            <article className="group flex flex-col justify-between gap-3 overflow-hidden rounded-3xl bg-surface px-7.5 pt-6.5 transition-shadow duration-300 hover:shadow-md md:h-92.5">
              <div className="flex flex-col gap-2">
                <h3 className="heading-3 text-ink">
                  Compare before you choose.
                </h3>
                <p className="body-base text-secondary">
                  See the price and worker details side by side.
                </p>
              </div>
              <div className="flex justify-center pt-1">
                <Image
                  src="/images/devices/compare-offers.png"
                  width={226}
                  height={456}
                  alt="Compare offers screen in Savant app"
                  className="h-auto w-52 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 md:w-56.5"
                />
              </div>
            </article>
          </Reveal>

          <Reveal delay={140}>
            <article className="group flex flex-col justify-between gap-3 overflow-hidden rounded-3xl bg-surface px-7.5 pt-6.5 transition-shadow duration-300 hover:shadow-md md:h-92.5">
              <div className="flex flex-col gap-2">
                <h3 className="heading-3 text-ink">
                  Already know who you want?
                </h3>
                <p className="body-base text-secondary">
                  Request a specific worker directly.
                </p>
              </div>
              <div className="flex justify-center pt-1">
                <Image
                  src="/images/devices/direct-booking.png"
                  width={226}
                  height={456}
                  alt="Direct booking review screen in Savant app"
                  className="h-auto w-52 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 md:w-56.5"
                />
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
