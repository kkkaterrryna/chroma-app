import { Avatar, Container, Reveal } from "@/components/ui/primitives";
import { media, people } from "@/data/media";

export default function Testimonials() {
  return (
    <section id="customers" className="py-16 md:py-24">
      <Container>
        <div className="grid grid-cols-1 gap-4 md:gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <figure className="flex h-full flex-col rounded-[24px] bg-surface p-6 ring-1 ring-line md:rounded-[28px] md:p-12">
              <div className="flex items-center gap-2 text-ink/70">
                <svg viewBox="0 0 20 20" className="size-5" fill="currentColor">
                  <path d="M2 17 10 3l8 14h-5l-3-5.5L7 17H2Z" />
                </svg>
                <span className="font-display text-[18px] font-semibold tracking-[-0.02em]">
                  Northfold
                </span>
              </div>
              <blockquote className="mt-7 font-display text-[25px] leading-[1.22] md:mt-10 md:text-[32px] lg:text-[38px] lg:leading-[1.18] font-normal tracking-[-0.025em] text-ink text-balance">
                “We moved forty thousand files from four drives into CHROMA in a weekend. Our
                designers stopped asking <span className="font-serif italic">where</span> things are
                and started talking about what’s next.”
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-4 pt-8 md:pt-12">
                <Avatar person={people.mara} size={56} />
                <div>
                  <div className="text-[15px] font-medium">Mara Lindqvist</div>
                  <div className="text-[14px] text-mute">
                    Creative Director, Northfold Studio · Copenhagen
                  </div>
                </div>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal
            delay={120}
            className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 lg:col-span-4 lg:grid-cols-1 lg:grid-rows-[1fr_auto]"
          >
            <figure className="flex flex-col rounded-[24px] bg-cobalt p-6 text-white md:rounded-[28px] md:p-9">
              <span className="font-display text-[15px] font-semibold tracking-[0.14em] text-white/80">
                HALDEN&nbsp;&amp;&nbsp;CO.
              </span>
              <blockquote className="mt-5 text-[17px] leading-[1.45] md:mt-6 md:text-[19px] tracking-[-0.01em]">
                “Our agencies pull from the brand portal instead of emailing us. Every logo they use
                is the right one now. That alone paid for it.”
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3 pt-8">
                <Avatar person={people.daniel} size={44} ring="ring-cobalt" />
                <div>
                  <div className="text-[14px] font-medium">Daniel Osei</div>
                  <div className="text-[13px] text-white/65">Head of Brand, Halden & Co.</div>
                </div>
              </figcaption>
            </figure>
            <div className="flex items-center gap-4 rounded-[24px] bg-surface p-5 ring-1 ring-line">
              <img src={media.studio} alt="" className="size-16 rounded-xl object-cover" />
              <div>
                <div className="flex gap-0.5 text-cobalt" aria-label="Rated 4.9 out of 5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} viewBox="0 0 12 12" className="size-3.5" fill="currentColor">
                      <path d="m6 .8 1.6 3.3 3.6.5-2.6 2.5.6 3.6L6 9l-3.2 1.7.6-3.6L.8 4.6l3.6-.5L6 .8Z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-1.5 text-[14px] leading-snug text-ink-3">
                  <span className="font-medium text-ink">4.9 / 5</span> from 1,200+ reviews by
                  design teams
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
