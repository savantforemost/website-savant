import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TRUST_SIGNALS } from "@/data/landing";

export function FindWorkersSection() {
  return (
    <section id="find-workers" className="bg-white">
      <div className="mx-auto flex max-w-360 flex-col gap-9 px-6 py-16 md:px-30 md:py-19">
        <Reveal>
          <SectionHeader
            label="02 / DISCOVER WORKERS"
            heading="Meet the person behind the work."
            description="See worker profiles, identity-check status, service details and work history before you make a decision."
          />
        </Reveal>

        {/* Worker profile feature grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Worker photography + floating illustrative badge */}
          <Reveal delay={60}>
            <div className="group relative min-h-105 overflow-hidden rounded-3xl bg-lavender md:h-130">
              <Image
                src="/images/photos/worker-musa.png"
                width={588}
                height={520}
                alt="Musa A., generator repair professional"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />
              <div className="absolute bottom-6 left-6 flex max-w-[calc(100%-3rem)] flex-col gap-1.5 rounded-[18px] bg-white p-4.5 shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 sm:w-77.5">
                <p className="text-[19px] font-medium leading-7 text-ink">
                  Musa A. · Generator repair
                </p>
                <div className="flex items-center gap-2">
                  <Image
                    src="/svg/icons/shield-sm.svg"
                    width={18}
                    height={18}
                    alt=""
                  />
                  <span className="body-xsmall font-medium text-brand">
                    ID Checked · Illustrative profile
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Profile preview + Device mockup */}
          <Reveal delay={140}>
            <div className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-surface p-7 pb-0 transition-shadow duration-300 hover:shadow-md md:h-130 md:flex-row md:items-start md:p-8.5 md:pb-0">
              <div className="flex max-w-60.5 flex-col gap-3">
                <h3 className="text-[24px] font-medium leading-9 tracking-[-0.02em] text-ink md:text-[29px] md:leading-10.75">
                  More than a name and number.
                </h3>
                <p className="body-base text-secondary">
                  Know what a worker does, where they work and which checks they
                  have completed.
                </p>
              </div>

              <div className="flex justify-center self-end md:pt-14">
                <Image
                  src="/images/devices/profile-id-checked.png"
                  width={252}
                  height={508}
                  alt="Worker profile screen with ID Checked badge"
                  className="h-auto w-56 transition-transform duration-500 ease-out group-hover:-translate-y-1.5 md:w-63"
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* Three trust signals */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TRUST_SIGNALS.map((signal, index) => (
            <Reveal key={signal.id} delay={index * 70}>
              <article className="flex flex-col gap-2 rounded-2xl p-4 transition-colors duration-200 hover:bg-surface">
                <Image src={signal.iconPath} width={24} height={24} alt="" />
                <h3 className="body-lead font-medium text-ink">
                  {signal.title}
                </h3>
                <p className="body-base text-secondary">{signal.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
