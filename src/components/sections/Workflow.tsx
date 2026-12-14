import { CheckCircle2, Globe2, Link2, UploadCloud } from "lucide-react";
import { Avatar, Container, Eyebrow, Reveal, Serif } from "@/components/ui/primitives";
import { media, people } from "@/data/media";

function StepVisualUpload() {
  return (
    <div className="rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/10">
      <div className="flex items-center gap-2 text-[12px] text-white/80">
        <UploadCloud className="size-4 text-[#9AA8F5]" /> Importing “SS25 Shoot — Day 2”
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div className="h-full w-[72%] rounded-full bg-[#9AA8F5]" />
      </div>
      <div className="mt-2 flex justify-between gap-3 font-mono text-[10.5px] text-white/45">
        <span className="whitespace-nowrap">842 / 1,164 files</span>
        <span className="whitespace-nowrap">
          <span className="hidden sm:inline">Reading metadata · </span>72%
        </span>
      </div>
    </div>
  );
}

function StepVisualReview() {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/10">
      <img src={media.vases} alt="" className="size-11 rounded-lg object-cover" />
      <div className="min-w-0 flex-1">
        <div className="text-[12px] text-white/85">Still_Vessels_04 · v2</div>
        <div className="mt-0.5 flex items-center gap-1 text-[11px] text-[#A9C29F]">
          <CheckCircle2 className="size-3" /> 3 of 3 approved
        </div>
      </div>
      <div className="flex -space-x-1">
        <Avatar person={people.mara} size={22} ring="ring-ink" />
        <Avatar person={people.daniel} size={22} ring="ring-ink" />
        <Avatar person={people.theo} size={22} ring="ring-ink" />
      </div>
    </div>
  );
}

function StepVisualShare() {
  return (
    <div className="rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/10">
      <div className="flex items-center gap-2 rounded-lg bg-white/[0.06] px-3 py-2 font-mono text-[11px] text-white/70">
        <Link2 className="size-3.5 shrink-0" />
        <span className="min-w-0 truncate">brand.aurelia.com/ss25</span>
        <span className="ml-auto shrink-0 rounded bg-[#9AA8F5] px-1.5 py-0.5 font-sans text-[10px] font-semibold text-ink">
          Copy
        </span>
      </div>
      <div className="mt-2.5 flex items-center gap-2 px-1 text-[11px] text-white/55">
        <Globe2 className="size-3.5 shrink-0" /> Press, retail partners · Originals · 30 days
      </div>
    </div>
  );
}

const steps = [
  {
    n: "01",
    title: "Collect everything",
    copy: "Drag in folders, connect your cloud drives or upload from set. CHROMA reads metadata and organises files as they arrive.",
    visual: <StepVisualUpload />,
  },
  {
    n: "02",
    title: "Curate and approve",
    copy: "Group selects into collections, invite reviewers and collect sign-off on the exact version — not a screenshot of it.",
    visual: <StepVisualReview />,
  },
  {
    n: "03",
    title: "Share with confidence",
    copy: "Send a portal or a link with the right permissions. Update a file once and every shared view updates with it.",
    visual: <StepVisualShare />,
  },
];

export default function Workflow() {
  return (
    <section id="how-it-works" className="bg-ink py-16 text-surface md:py-28">
      <Container>
        <div className="grid grid-cols-1 items-end gap-5 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <Eyebrow className="text-white/50">How it works</Eyebrow>
            <h2 className="mt-4 font-display text-[34px] leading-[1.04] md:mt-5 md:text-[44px] lg:text-[52px] lg:leading-[1.02] font-medium tracking-[-0.035em] text-balance">
              From shoot to shelf in <Serif>three calm steps.</Serif>
            </h2>
          </div>
          <p className="text-[16px] leading-[1.6] text-white/55 md:text-[17px] lg:col-span-4 lg:col-start-9">
            Most teams are fully set up in an afternoon. Bring your existing folders — CHROMA keeps
            the structure and adds the order.
          </p>
        </div>

        <div className="relative mt-10 grid grid-cols-1 gap-4 md:mt-16 md:gap-5 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 110} className="h-full">
              <div className="flex h-full flex-col rounded-[20px] bg-white/[0.035] p-6 ring-1 ring-white/[0.08] md:rounded-[24px] md:p-7">
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-full font-mono text-[12px] ring-1 ring-white/20">
                    {s.n}
                  </span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <h3 className="mt-6 font-display text-[24px] md:mt-8 md:text-[26px] font-medium tracking-[-0.02em]">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-white/55">{s.copy}</p>
                <div className="mt-auto flex flex-col justify-end pt-6 md:pt-8 lg:min-h-[124px]">
                  {s.visual}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
