import Image from "next/image";
import { DeviceMockupPlaceholder } from "@/components/ui/MediaPlaceholder";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PAYMENT_BENEFITS } from "@/data/landing";

export function PaymentProtectionSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-360 grid-cols-1 items-center gap-12 px-6 py-16 md:px-30 md:py-19 lg:grid-cols-[474fr_670fr] lg:gap-14">
        <div className="flex flex-col gap-5">
          <SectionHeader
            label="03 / SAFER PAYMENTS · PLANNED"
            heading="Your money, held safe."
            description="A planned payment experience that keeps money protected while the work is being done."
            headingVariant="lg"
          />

          <div className="flex flex-col gap-4.5 pt-1">
            {PAYMENT_BENEFITS.map((benefit) => (
              <div key={benefit.id} className="flex items-start gap-3">
                <Image
                  src={benefit.iconPath}
                  width={24}
                  height={24}
                  alt=""
                  className="mt-0.5 shrink-0"
                />
                <div className="flex flex-col gap-0.5">
                  <h3 className="text-[17px] font-medium leading-6.25 text-ink">
                    {benefit.title}
                  </h3>
                  <p className="body-small text-secondary">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment product visual matching Figma 32:29726 */}
        <div className="relative flex min-h-115 items-end justify-center overflow-hidden rounded-3xl bg-linear-[127deg] from-lavender-pale to-lavender-mid px-6 pt-9 md:h-136.25">
          <DeviceMockupPlaceholder
            screenName="PAY-07 / Money held safe"
            caption="Planned payment escrow screen slot"
            className="h-104 w-62 rounded-b-none border-b-0 md:h-124 md:w-67.5"
          />

          <div className="absolute bottom-6 left-6 flex flex-col gap-2 rounded-[20px] bg-white p-4 shadow-md md:bottom-11 md:left-7.5">
            <Image
              src="/svg/icons/shield-lg.svg"
              width={32}
              height={32}
              alt=""
            />
            <p className="text-[17px] font-medium leading-6.25 text-ink">
              Money held safe
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
