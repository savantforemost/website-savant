"use client";

import { useState } from "react";
import { GetAppButton } from "@/components/providers/GetAppModalProvider";
import { ChevronDownIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FAQ_ITEMS } from "@/data/landing";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="bg-ink-deep">
      <div className="mx-auto grid max-w-360 grid-cols-1 gap-12 px-6 py-18 md:px-30 md:pt-25 md:pb-22.5 lg:grid-cols-[420fr_712fr] lg:gap-17">
        <Reveal>
          <div className="flex flex-col items-start gap-4">
            <SectionHeader
              label="08 / QUESTIONS"
              heading={"Frequently asked\nquestions."}
              description="Need a little more help? Contact Savant support."
              theme="dark"
              headingVariant="lg"
            />
            <div className="pt-1">
              <GetAppButton variant="light" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <div className="flex flex-col">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="border-b border-border-dark">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex h-15.5 w-full cursor-pointer items-center justify-between gap-4 text-left text-[17px] font-medium leading-6.25 text-white transition-colors hover:text-muted-dark"
                >
                  <span>{item.question}</span>
                  <ChevronDownIcon
                    className={`size-5 shrink-0 text-muted-dark transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-4.5 pr-8 body-base text-muted-dark">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
