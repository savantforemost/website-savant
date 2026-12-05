import Image from "next/image";
import Link from "next/link";
import { GetAppButton } from "@/components/providers/GetAppModalProvider";
import { Reveal } from "@/components/ui/Reveal";
import { FOOTER_COLUMNS } from "@/data/landing";

export function ClosingFooterSection() {
  return (
    <footer id="get-the-app" className="bg-ink-deep">
      <div className="mx-auto flex max-w-360 flex-col gap-12 px-6 py-12 md:px-30">
        {/* Closing download banner matching Figma 32:29968 */}
        <Reveal>
          <div className="group relative flex flex-col items-start justify-between gap-8 overflow-hidden rounded-3xl bg-linear-[127deg] from-[#28243e] to-[#3a2c8f] px-7 py-9 md:min-h-88.75 md:flex-row md:items-center md:px-9.5 md:py-10">
            <div className="flex max-w-157.5 flex-col items-start gap-4">
              <span className="body-xsmall font-medium uppercase tracking-wider text-muted-dark">
                SAVANT
              </span>
              <h2 className="display-banner text-white">
                The right help is
                <br />
                closer than you think.
              </h2>
              <p className="body-large text-muted-dark">
                Find local professionals and make your next service request with
                confidence.
              </p>
              <div className="pt-1">
                <GetAppButton variant="light" scrollToDownload={false} />
              </div>
            </div>

            <div className="self-center md:-mb-60 md:self-end">
              <Image
                src="/images/devices/closing-home.png"
                width={337}
                height={591}
                alt="Savant mobile app home screen"
                className="h-auto w-64 drop-shadow-2xl transition-transform duration-500 ease-out group-hover:-translate-y-1.5 md:w-84.25"
              />
            </div>
          </div>
        </Reveal>

        {/* Footer columns */}
        <div className="grid grid-cols-1 gap-10 pt-2 md:grid-cols-[340fr_220fr_220fr_220fr] md:gap-15">
          <div className="flex flex-col gap-3.5">
            <Link
              href="/"
              className="text-[36px] font-medium leading-10 tracking-[-0.04em] text-white"
            >
              savant<span className="text-brand">.</span>
            </Link>
            <p className="body-base text-muted-dark">
              Trusted help for everyday work.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.heading} className="flex flex-col gap-3.5">
              <h3 className="body-xsmall font-medium text-muted-dark">
                {col.heading}
              </h3>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="body-base text-white transition-colors hover:text-muted-dark"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="h-px w-full bg-border-dark" />

        <div className="flex flex-col items-start justify-between gap-4 body-xsmall text-muted-dark sm:flex-row sm:items-center">
          <p>© 2026 Savant</p>
          <p>Privacy · Terms · Contact</p>
        </div>
      </div>
    </footer>
  );
}
