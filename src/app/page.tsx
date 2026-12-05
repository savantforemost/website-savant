import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-360 overflow-hidden">
      <nav
        className="flex h-18 items-center gap-5 border-b border-surface px-[6%] md:h-22 md:gap-11 md:px-[7.2%]"
        aria-label="Main navigation"
      >
        <Link
          className="mr-auto font-archivo text-[27px] font-extrabold tracking-[-1.8px]"
          href="/"
        >
          savant<span className="text-brand">.</span>
        </Link>
        <a
          className="hidden text-body-small text-secondary md:inline"
          href="#how-it-works"
        >
          How it works
        </a>
        <a
          className="rounded-full border border-surface px-4.5 py-3 label-small"
          href="#get-started"
        >
          Get started <span className="ml-3" aria-hidden="true">↗</span>
        </a>
      </nav>

      <section
        className="relative min-h-222.5 px-[6%] pb-107.5 pt-17 md:min-h-162.5 md:px-[7.2%] md:pb-12 md:pt-26.25"
        id="get-started"
      >
        <div className="relative z-10 max-w-112.5">
          <p className="mb-7 flex items-center label-xsmall tracking-[1.8px] text-secondary">
            <span className="mr-2 inline-block size-1.75 rounded-full bg-brand" />
            GOOD WORK. GOOD PEOPLE.
          </p>
          <h1 className="heading-1 mb-5.5 text-ink md:text-[48px] md:leading-13">
            Find the right
            <br />
            help. <em className="not-italic text-brand">Feel good</em>
            <br />
            about it.
          </h1>
          <p className="max-w-95 body-base text-secondary">
            From a leaking tap to a big idea, meet skilled people you can trust
            to get it done.
          </p>
          <a
            className="mt-5 inline-flex items-center rounded-full bg-brand px-5.5 py-4 label-small text-white transition hover:-translate-y-px hover:bg-deep"
            href="#how-it-works"
          >
            Find your person <span className="ml-3" aria-hidden="true">↗</span>
          </a>
          <p className="mt-4.25 geist-supporting text-secondary">
            Your money stays protected until the work is done.
          </p>
        </div>

        <div
          className="absolute bottom-16.25 left-1/2 grid size-[min(82vw,370px)] -translate-x-1/2 place-items-center rounded-full bg-surface md:bottom-auto md:left-auto md:right-[10%] md:top-27 md:size-102.5 md:translate-x-0"
          aria-hidden="true"
        >
          <div className="absolute size-[53%] rounded-full bg-lavender md:size-54.5" />
          <div className="absolute size-[76%] rotate-[-28deg] scale-y-[.38] rounded-full border border-brand md:size-77.5" />
          <div className="absolute size-[76%] rotate-56 scale-y-[.55] rounded-full border border-green md:size-77.5" />
          <span className="absolute right-[22%] top-[18%] text-[32px] text-deep">✳</span>
          <span className="absolute bottom-[22%] left-[18%] text-[24px] text-light">✳</span>
          <div className="absolute bottom-[21%] right-1 rotate-[-5deg] rounded bg-white px-4.5 py-3.5 text-[11px] leading-normal shadow-[0_8px_26px_rgb(21_21_33/8%)]">
            Good work
            <br />
            <strong className="font-archivo text-[16px] font-bold">
              starts here
            </strong>
          </div>
        </div>

        <div className="absolute bottom-7.5 left-[6%] label-xsmall tracking-[1.5px] text-secondary md:bottom-10.5 md:left-[7.2%]">
          <span className="mr-3 text-ink">01</span> / A BETTER WAY TO GET
          THINGS DONE
        </div>
      </section>

      <section
        className="bg-ice px-[6%] py-19 md:px-[7.2%] md:py-27.5 md:pb-31.25"
        id="how-it-works"
      >
        <p className="label-xsmall tracking-[1.8px] text-secondary">
          SIMPLE BY DESIGN
        </p>
        <h2 className="mt-5.5 mb-11 heading-2 text-ink md:mb-15.5 md:text-[38px] md:leading-10.5">
          Good help should
          <br />
          feel <em className="not-italic text-brand">this easy.</em>
        </h2>
        <div className="grid grid-cols-1 gap-7.5 md:grid-cols-3 md:gap-12">
          <article className="border-t border-surface pt-5">
            <span className="label-xsmall text-brand">01</span>
            <h3 className="mt-5.5 mb-2 heading-4 text-ink md:mt-8.5">
              Tell us what you need
            </h3>
            <p className="max-w-68.75 body-small text-secondary">
              Pick a service and share a few details. A photo or voice note
              works too.
            </p>
          </article>
          <article className="border-t border-surface pt-5">
            <span className="label-xsmall text-brand">02</span>
            <h3 className="mt-5.5 mb-2 heading-4 text-ink md:mt-8.5">
              Meet your person
            </h3>
            <p className="max-w-68.75 body-small text-secondary">
              Choose a verified professional who fits your job, budget, and
              schedule.
            </p>
          </article>
          <article className="border-t border-surface pt-5">
            <span className="label-xsmall text-brand">03</span>
            <h3 className="mt-5.5 mb-2 heading-4 text-ink md:mt-8.5">
              Relax. It’s handled.
            </h3>
            <p className="max-w-68.75 body-small text-secondary">
              Your payment is held safely until the work is finished.
            </p>
          </article>
        </div>
      </section>

      <footer className="flex items-center px-[6%] py-7 md:px-[7.2%] md:py-8.5">
        <Link
          className="mr-auto font-archivo text-[27px] font-extrabold tracking-[-1.8px]"
          href="/"
        >
          savant<span className="text-brand">.</span>
        </Link>
        <p className="geist-supporting text-secondary">
          Trusted help, made human.
        </p>
      </footer>
    </main>
  );
}
