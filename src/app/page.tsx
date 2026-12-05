export default function Home() {
  return (
    <main className="mx-auto max-w-[1440px] overflow-hidden">
      <nav
        className="flex h-[72px] items-center gap-5 border-b border-surface px-[6%] md:h-[88px] md:gap-11 md:px-[7.2%]"
        aria-label="Main navigation"
      >
        <a
          className="mr-auto font-archivo text-[27px] font-extrabold tracking-[-1.8px]"
          href="/"
        >
          savant<span className="text-brand">.</span>
        </a>
        <a
          className="hidden text-body-small text-secondary md:inline"
          href="#how-it-works"
        >
          How it works
        </a>
        <a
          className="rounded-full border border-surface px-[18px] py-3 label-small"
          href="#get-started"
        >
          Get started <span className="ml-3" aria-hidden="true">↗</span>
        </a>
      </nav>

      <section
        className="relative min-h-[890px] px-[6%] pb-[430px] pt-[68px] md:min-h-[650px] md:px-[7.2%] md:pb-12 md:pt-[105px]"
        id="get-started"
      >
        <div className="relative z-10 max-w-[450px]">
          <p className="mb-7 flex items-center label-xsmall tracking-[1.8px] text-secondary">
            <span className="mr-2 inline-block size-[7px] rounded-full bg-brand" />
            GOOD WORK. GOOD PEOPLE.
          </p>
          <h1 className="heading-1 mb-[22px] text-ink md:text-[48px] md:leading-[52px]">
            Find the right
            <br />
            help. <em className="not-italic text-brand">Feel good</em>
            <br />
            about it.
          </h1>
          <p className="max-w-[380px] body-base text-secondary">
            From a leaking tap to a big idea, meet skilled people you can trust
            to get it done.
          </p>
          <a
            className="mt-5 inline-flex items-center rounded-full bg-brand px-[22px] py-4 label-small text-white transition hover:-translate-y-px hover:bg-deep"
            href="#how-it-works"
          >
            Find your person <span className="ml-3" aria-hidden="true">↗</span>
          </a>
          <p className="mt-[17px] geist-supporting text-secondary">
            Your money stays protected until the work is done.
          </p>
        </div>

        <div
          className="absolute bottom-[65px] left-1/2 grid size-[min(82vw,370px)] -translate-x-1/2 place-items-center rounded-full bg-surface md:bottom-auto md:left-auto md:right-[10%] md:top-[108px] md:size-[410px] md:translate-x-0"
          aria-hidden="true"
        >
          <div className="absolute size-[53%] rounded-full bg-lavender md:size-[218px]" />
          <div className="absolute size-[76%] rotate-[-28deg] scale-y-[.38] rounded-full border border-brand md:size-[310px]" />
          <div className="absolute size-[76%] rotate-[56deg] scale-y-[.55] rounded-full border border-green md:size-[310px]" />
          <span className="absolute right-[22%] top-[18%] text-[32px] text-deep">✳</span>
          <span className="absolute bottom-[22%] left-[18%] text-[24px] text-light">✳</span>
          <div className="absolute bottom-[21%] right-1 rotate-[-5deg] rounded bg-white px-[18px] py-[14px] text-[11px] leading-[1.5] shadow-[0_8px_26px_rgb(21_21_33_/_8%)]">
            Good work
            <br />
            <strong className="font-archivo text-[16px] font-bold">
              starts here
            </strong>
          </div>
        </div>

        <div className="absolute bottom-[30px] left-[6%] label-xsmall tracking-[1.5px] text-secondary md:bottom-[42px] md:left-[7.2%]">
          <span className="mr-3 text-ink">01</span> / A BETTER WAY TO GET
          THINGS DONE
        </div>
      </section>

      <section
        className="bg-ice px-[6%] py-[76px] md:px-[7.2%] md:py-[110px] md:pb-[125px]"
        id="how-it-works"
      >
        <p className="label-xsmall tracking-[1.8px] text-secondary">
          SIMPLE BY DESIGN
        </p>
        <h2 className="mt-[22px] mb-11 heading-2 text-ink md:mb-[62px] md:text-[38px] md:leading-[42px]">
          Good help should
          <br />
          feel <em className="not-italic text-brand">this easy.</em>
        </h2>
        <div className="grid grid-cols-1 gap-[30px] md:grid-cols-3 md:gap-12">
          <article className="border-t border-surface pt-5">
            <span className="label-xsmall text-brand">01</span>
            <h3 className="mt-[22px] mb-2 heading-4 text-ink md:mt-[34px]">
              Tell us what you need
            </h3>
            <p className="max-w-[275px] body-small text-secondary">
              Pick a service and share a few details. A photo or voice note
              works too.
            </p>
          </article>
          <article className="border-t border-surface pt-5">
            <span className="label-xsmall text-brand">02</span>
            <h3 className="mt-[22px] mb-2 heading-4 text-ink md:mt-[34px]">
              Meet your person
            </h3>
            <p className="max-w-[275px] body-small text-secondary">
              Choose a verified professional who fits your job, budget, and
              schedule.
            </p>
          </article>
          <article className="border-t border-surface pt-5">
            <span className="label-xsmall text-brand">03</span>
            <h3 className="mt-[22px] mb-2 heading-4 text-ink md:mt-[34px]">
              Relax. It’s handled.
            </h3>
            <p className="max-w-[275px] body-small text-secondary">
              Your payment is held safely until the work is finished.
            </p>
          </article>
        </div>
      </section>

      <footer className="flex items-center px-[6%] py-7 md:px-[7.2%] md:py-[34px]">
        <a
          className="mr-auto font-archivo text-[27px] font-extrabold tracking-[-1.8px]"
          href="/"
        >
          savant<span className="text-brand">.</span>
        </a>
        <p className="geist-supporting text-secondary">
          Trusted help, made human.
        </p>
      </footer>
    </main>
  );
}
