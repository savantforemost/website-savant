import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MORE_FEATURES } from "@/data/landing";

export function MoreFeaturesSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto flex max-w-360 flex-col gap-8 px-6 py-16 md:px-30 md:py-19">
        <SectionHeader
          label="06 / MORE FEATURES"
          heading="Help that works around you."
          description="From conversations to support, the Savant experience is designed to be straightforward."
          align="center"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {MORE_FEATURES.map((feature) => (
            <article
              key={feature.id}
              className="flex flex-col items-center gap-4.5 rounded-3xl border border-border-subtle bg-white p-7 text-center md:min-h-81.5 md:justify-center"
            >
              <div
                className={`flex size-26 items-center justify-center rounded-[30px] ${feature.iconBgClass}`}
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
          ))}
        </div>
      </div>
    </section>
  );
}
