import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ILLUSTRATIVE_USE_CASES } from "@/data/landing";

export function StoriesSection() {
  return (
    <section className="bg-surface">
      <div className="mx-auto flex max-w-360 flex-col gap-8.5 px-6 py-16 md:px-30 md:py-20">
        <Reveal>
          <SectionHeader
            label="07 / BUILT FOR REAL LIFE"
            heading="Everyday problems. Real people."
            description="Savant is designed for the people who need reliable home services and the professionals who provide them."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ILLUSTRATIVE_USE_CASES.map((story, index) => (
            <Reveal key={story.id} delay={index * 70}>
              <article className="group flex flex-col gap-2.5 rounded-[20px] bg-white p-5 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-md">
                <div className="overflow-hidden rounded-[14px]">
                  <Image
                    src={story.imagePath}
                    width={344}
                    height={140}
                    alt={story.imageAlt}
                    className="h-35 w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <span className="pt-1 label-pill text-brand">
                  {story.audience}
                </span>
                <h3 className="text-[23px] font-medium leading-8.5 tracking-[-0.02em] text-ink">
                  {story.title}
                </h3>
                <p className="body-small text-secondary">{story.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
