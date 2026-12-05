import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MORE_FEATURES } from "@/data/landing";

export function MoreFeaturesSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-360 flex-col gap-8 px-6 py-16 md:px-30 md:py-19">
        <Reveal>
          <SectionHeader
            label="06 / MORE FEATURES"
            heading="Help that works around you."
            description="From conversations to support, the Savant experience is designed to be straightforward."
            align="center"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {MORE_FEATURES.map((feature, index) => (
            <Reveal key={feature.id} delay={index * 70}>
              <article className="group flex flex-col items-center gap-4.5 rounded-3xl border border-border-subtle bg-white p-7 text-center transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md md:min-h-81.5 md:justify-center">
                <div
                  className={`flex size-26 items-center justify-center rounded-[30px] transition-transform duration-300 ease-out group-hover:scale-105 ${feature.iconBgClass}`}
                >
                  <Image
                    src={feature.iconPath}
                    width={48}
                    height={48}
                    alt=""
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="heading-4 text-ink">{feature.title}</h3>
                  <p className="body-base text-secondary">
                    {feature.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
