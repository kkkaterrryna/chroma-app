import { Link, useNavigate } from "react-router";
import { LogoMark } from "@/components/brand/Logo";
import { Button, Container, Reveal, Serif } from "@/components/ui/primitives";
import { useDemo } from "@/components/site/Demo";
import { media } from "@/data/media";

export default function FinalCta() {
  const navigate = useNavigate();
  const { openDemo } = useDemo();
  return (
    <section className="pb-16 md:pb-28">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[24px] bg-ink px-6 py-12 text-surface md:rounded-[32px] md:px-12 md:py-16 lg:px-16 lg:py-20">
          <div className="relative z-10 max-w-[560px] lg:max-w-[500px] xl:max-w-[560px]">
            <LogoMark size={36} inverted />
            <h2 className="mt-7 font-display text-[40px] leading-[1] md:mt-8 md:text-[54px] lg:text-[64px] lg:leading-[0.98] font-medium tracking-[-0.04em] text-balance">
              Give your work the home it <Serif>deserves.</Serif>
            </h2>
            <p className="mt-5 max-w-[460px] text-[16px] leading-[1.6] text-white/60 md:mt-6 md:text-[17.5px]">
              Start with your messiest folder. Most teams see the difference within the first
              afternoon.
            </p>

            <form
              className="mt-8 flex max-w-[480px] items-center gap-2 rounded-full md:mt-10 bg-white/[0.06] p-1.5 ring-1 ring-white/15 focus-within:ring-white/35"
              onSubmit={(e) => {
                e.preventDefault();
                navigate("/app/dashboard");
              }}
            >
              <label htmlFor="cta-email" className="sr-only">
                Work email
              </label>
              <input
                id="cta-email"
                type="email"
                placeholder="you@studio.com"
                className="h-10 min-w-0 flex-1 bg-transparent px-3 sm:px-4 text-[15px] text-surface placeholder:text-white/35 focus:outline-none"
              />
              <button
                type="submit"
                className="h-10 shrink-0 cursor-pointer rounded-full bg-surface px-4 sm:px-5 text-[14.5px] font-medium text-ink transition-colors hover:bg-white"
              >
                Start free
              </button>
            </form>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-[14px]">
              <Button variant="outline-light" size="sm" arrow onClick={() => openDemo()}>
                Book a demo
              </Button>
              <Link
                to="/app/dashboard"
                className="py-2 text-white/60 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white"
              >
                Explore the product
              </Link>
            </div>
          </div>

          {/* Editorial collage — two offset columns, faded into the panel */}
          <div
            className="absolute inset-y-0 right-10 hidden w-[300px] gap-4 lg:flex xl:right-16 xl:w-[460px]"
            aria-hidden="true"
          >
            <div className="flex flex-1 -translate-y-16 flex-col gap-4">
              {[media.vases, media.dunes, media.leaves].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className={`w-full rounded-2xl object-cover ring-1 ring-white/10 ${i === 1 ? "h-[180px]" : "h-[260px]"}`}
                />
              ))}
            </div>
            <div className="flex flex-1 translate-y-10 flex-col gap-4">
              {[media.portrait, media.skincare, media.studio].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className={`w-full rounded-2xl object-cover ring-1 ring-white/10 ${i === 0 ? "h-[300px]" : "h-[220px]"}`}
                />
              ))}
            </div>
            <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-ink to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
