import { ArrowRight, Check } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { Container, Reveal, SectionHeading, Serif } from "@/components/ui/primitives";

const before = [
  { file: "Logo_FINAL_v7_USE-THIS.png", issue: "4 duplicates" },
  { file: "SS25 selects (Mara edits) copy/", issue: "Which one?" },
  { file: "brand-guidelines-2021.pdf", issue: "Outdated" },
  { file: "IMG_4471.JPG … IMG_4890.JPG", issue: "Untagged" },
  { file: "Re: Re: Fwd: approved??", issue: "Lost sign-off" },
  { file: "Shared link — anyone can edit", issue: "No control" },
];

const after = [
  { file: "Aurelia_Wordmark.svg", fix: "One source of truth · v4" },
  { file: "SS25 Selects", fix: "Smart collection · 312" },
  { file: "Brand Guidelines 2025", fix: "Live in brand portal" },
  { file: "4,812 shoot images", fix: "Tagged by shoot & colour" },
  { file: "Look 07 — v3", fix: "Approved by Mara · 12 Feb" },
  { file: "Aurelia Press Kit", fix: "View & download · expires 30 Apr" },
];

const stats = [
  { value: "8.4 hrs", label: "saved per designer, every week, on searching and re-sending files" },
  { value: "63%", label: "fewer duplicate files within the first 90 days of migration" },
  { value: "3×", label: "faster approvals when reviews move out of email threads" },
];

export default function Problem() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid grid-cols-1 items-end gap-5 lg:grid-cols-12 lg:gap-8">
          <SectionHeading
            className="lg:col-span-7"
            eyebrow="The problem"
            title={
              <>
                Creative work outgrew <Serif>the shared drive.</Serif>
              </>
            }
          />
          <p className="text-[16px] leading-[1.6] text-mute md:text-[17px] lg:col-span-4 lg:col-start-9">
            Files live in five places, approvals live in email, and the right logo lives in
            someone's downloads folder. CHROMA gives every asset a home, a history and an owner.
          </p>
        </div>

        <Reveal className="mt-10 grid grid-cols-1 items-stretch md:mt-16 lg:grid-cols-[1fr_72px_1fr]">
          {/* Before */}
          <div className="rounded-[20px] bg-paper-2 p-5 ring-1 ring-line md:rounded-[24px] md:p-8">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11.5px] tracking-[0.12em] text-mute uppercase">
                Without CHROMA
              </span>
              <span className="hidden font-mono text-[11px] text-faint sm:inline">
                ~/Desktop/Shared/Final
              </span>
            </div>
            <ul className="mt-6 space-y-2">
              {before.map((b, i) => (
                <li
                  key={b.file}
                  className="flex items-center gap-3 rounded-xl bg-surface/60 px-3 py-3 ring-1 ring-line md:px-4"
                  style={{
                    transform: `translateX(${[0, 6, -2, 8, 1, 4][i]}px) rotate(${[-0.4, 0.5, -0.2, 0.3, -0.5, 0.2][i]}deg)`,
                  }}
                >
                  <span className="size-3.5 shrink-0 rounded-[3px] bg-line-strong" />
                  <span className="min-w-0 truncate font-mono text-[12px] text-ink-3 md:text-[12.5px]">
                    {b.file}
                  </span>
                  <span className="ml-auto shrink-0 rounded-md bg-clay-soft px-2 py-0.5 text-[11px] font-medium text-clay">
                    {b.issue}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-10 -my-3 flex items-center justify-center lg:my-0">
            <span className="flex size-11 items-center justify-center rounded-full bg-ink text-surface shadow-float">
              <ArrowRight className="size-4.5 rotate-90 lg:rotate-0" />
            </span>
          </div>

          {/* After */}
          <div className="rounded-[20px] bg-surface p-5 shadow-card ring-1 ring-line md:rounded-[24px] md:p-8">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 font-mono text-[11.5px] tracking-[0.12em] text-ink uppercase">
                <LogoMark size={14} /> With CHROMA
              </span>
              <span className="hidden font-mono text-[11px] text-faint sm:inline">
                Northfold / Libraries
              </span>
            </div>
            <ul className="mt-6 space-y-2">
              {after.map((a) => (
                <li
                  key={a.file}
                  className="flex items-center gap-3 rounded-xl px-3 py-3 ring-1 ring-line md:px-4"
                >
                  <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-cobalt text-white">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13.5px] font-medium text-ink">
                      {a.file}
                    </span>
                    <span className="block truncate text-[12px] text-mute sm:hidden">{a.fix}</span>
                  </span>
                  <span className="ml-auto hidden shrink-0 text-[12px] text-mute sm:inline">
                    {a.fix}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="mt-14 grid divide-y divide-line border-y border-line md:mt-20 md:grid-cols-3 md:divide-x md:divide-y-0">
          {stats.map((s) => (
            <div key={s.value} className="py-7 md:px-6 md:py-10 md:first:pl-0 lg:px-10">
              <div className="font-display text-[48px] leading-none md:text-[52px] lg:text-[64px] font-medium tracking-[-0.04em]">
                {s.value}
              </div>
              <p className="mt-3 max-w-[300px] text-[15px] leading-[1.55] text-mute md:mt-4">
                {s.label}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-[11px] text-faint">
          Median results across 180 teams in their first quarter on CHROMA.
        </p>
      </Container>
    </section>
  );
}
