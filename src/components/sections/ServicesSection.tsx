import Image from "next/image";
import { ActionButton } from "@/components/ui/ActionButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SERVICE_CATEGORIES } from "@/data/landing";

export function ServicesSection() {
  return (
    <section id="services" className="bg-white">
      <div className="mx-auto flex max-w-360 flex-col items-center gap-8 px-6 py-16 md:px-30 md:py-19">
        <SectionHeader
          label="04 / EVERYDAY SERVICES"
          heading="From small fixes to bigger jobs."
          description="Find the right kind of professional for the task at hand."
          align="center"
        />

        <div className="grid w-full grid-cols-2 gap-4 lg:grid-cols-4">
          {SERVICE_CATEGORIES.map((service) => (
            <article
              key={service.id}
              className={`flex h-39 flex-col items-center justify-center gap-2.5 rounded-[20px] p-3 text-center transition-transform hover:-translate-y-0.5 ${service.bgClass}`}
            >
              <div className="flex h-18 items-center justify-center">
                <Image
                  src={service.svgPath}
                  width={92}
                  height={72}
                  alt={service.name}
                  className="max-h-18 w-auto object-contain"
                />
              </div>
              <h3 className="body-base font-medium leading-5.5 text-ink">
                {service.name}
              </h3>
            </article>
          ))}
        </div>

        <ActionButton variant="primary" href="#find-workers">
          Explore services
        </ActionButton>
      </div>
    </section>
  );
}
