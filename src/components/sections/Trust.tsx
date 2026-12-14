import { Container } from "@/components/ui/primitives";

function Logos() {
  return (
    <>
      <span className="flex items-center gap-2">
        <svg viewBox="0 0 20 20" className="size-5" fill="currentColor">
          <path d="M2 17 10 3l8 14h-5l-3-5.5L7 17H2Z" />
        </svg>
        <span className="font-display text-[19px] font-semibold tracking-[-0.02em]">Northfold</span>
      </span>
      <span className="flex items-center gap-1.5">
        <svg viewBox="0 0 20 20" className="size-4" fill="currentColor">
          <rect x="2" y="2" width="5" height="16" rx="1" />
          <rect x="13" y="2" width="5" height="16" rx="1" />
          <rect x="7" y="8" width="6" height="4" />
        </svg>
        <span className="font-display text-[16px] font-semibold tracking-[0.14em]">
          HALDEN&nbsp;&amp;&nbsp;CO.
        </span>
      </span>
      <span className="font-serif text-[27px] tracking-[0.01em] italic">Aurelia</span>
      <span className="font-mono text-[14px] font-medium tracking-[0.12em]">MONO/STUDIO</span>
      <span className="flex items-center gap-2">
        <svg
          viewBox="0 0 20 20"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <circle cx="10" cy="10" r="7.5" />
          <path d="M2.5 10h15" />
        </svg>
        <span className="font-display text-[19px] font-medium tracking-[-0.02em]">fieldwork</span>
      </span>
      <span className="font-serif text-[22px] tracking-[0.12em] uppercase">Kinsey Parke</span>
      <span className="flex items-center gap-2">
        <svg
          viewBox="0 0 22 22"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <ellipse cx="11" cy="11" rx="9.5" ry="4.5" transform="rotate(-25 11 11)" />
          <circle cx="11" cy="11" r="3" fill="currentColor" stroke="none" />
        </svg>
        <span className="font-display text-[19px] font-semibold tracking-[0.02em]">Orrery</span>
      </span>
    </>
  );
}

export default function Trust() {
  return (
    <section className="pt-2 pb-4 md:pt-16 md:pb-20">
      <Container>
        <div className="flex items-center gap-6">
          <p className="shrink-0 text-[13.5px] text-mute md:text-[14px]">
            Trusted by <span className="font-medium text-ink">2,400+</span> studios and brand teams
          </p>
          <span className="h-px flex-1 bg-line" />
        </div>
        <div className="mt-10 hidden items-center justify-between text-ink/55 xl:flex">
          <Logos />
        </div>
      </Container>

      {/* Smaller screens: logos drift in a slow marquee instead of wrapping into uneven rows */}
      <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] xl:hidden">
        <div className="marquee flex w-max items-center gap-14 pr-14 text-ink/55">
          <Logos />
          <Logos />
        </div>
      </div>
    </section>
  );
}
