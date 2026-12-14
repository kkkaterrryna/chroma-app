import type { CSSProperties } from "react";
import { Link } from "react-router";
import { ArrowRight, CheckCircle2, Globe2 } from "lucide-react";
import LibraryPreview from "@/components/product/LibraryPreview";
import { Avatar, AvatarStack, Button, Container, Scaled, Serif } from "@/components/ui/primitives";
import { useDemo } from "@/components/site/Demo";
import { media, people } from "@/data/media";

export default function Hero() {
  const { openDemo } = useDemo();
  return (
    <section className="relative overflow-hidden pt-8 pb-14 md:pt-16 md:pb-24">
      <Container>
        <Link
          to="/app/portals"
          className="rise group inline-flex h-8 max-w-full items-center gap-2.5 rounded-full bg-surface pr-3 pl-1 text-[13px] text-ink-3 ring-1 ring-line transition-colors hover:ring-line-strong"
        >
          <span className="rounded-full bg-cobalt-soft px-2.5 py-0.5 text-[11.5px] font-medium text-cobalt-deep">
            New
          </span>
          <span className="truncate">
            Shared Portals 2.0
            <span className="hidden sm:inline"> — custom domains and download analytics</span>
          </span>
          <ArrowRight className="size-3.5 shrink-0 text-faint transition-transform group-hover:translate-x-0.5" />
        </Link>

        <h1 className="mt-6 font-display text-[44px] leading-[0.98] font-medium tracking-[-0.04em] text-ink sm:text-[60px] md:mt-8 md:text-[72px] lg:text-[88px] lg:leading-[0.95] lg:tracking-[-0.045em] xl:text-[108px] xl:whitespace-nowrap">
          <span className="rise block" style={{ "--d": "80ms" } as CSSProperties}>
            Creative work,
          </span>
          <span className="rise block" style={{ "--d": "180ms" } as CSSProperties}>
            <Serif>beautifully</Serif> organised.
          </span>
        </h1>

        <div
          className="rise mt-8 flex flex-col gap-7 border-t border-line pt-6 md:mt-10 md:pt-8 lg:grid lg:grid-cols-12 lg:items-end lg:gap-8"
          style={{ "--d": "300ms" } as CSSProperties}
        >
          <p className="text-[16.5px] leading-[1.6] text-ink-3 text-pretty md:text-[18.5px] lg:col-span-6">
            CHROMA is the asset workspace for studios and brand teams. Collect, organise, approve
            and share every image, file and brand asset — in one library your whole team will
            actually use.
          </p>
          <div className="flex flex-col items-start lg:col-span-5 lg:col-start-8 lg:items-end">
            <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto lg:flex-row-reverse">
              <Button size="lg" arrow href="/app/dashboard">
                Start free
              </Button>
              <Button size="lg" variant="secondary" onClick={() => openDemo()}>
                Book a demo
              </Button>
            </div>
            <p className="mt-4 flex flex-wrap gap-x-2 font-mono text-[11.5px] tracking-[0.02em] text-faint lg:justify-end">
              <span className="whitespace-nowrap">14-day trial ·</span>
              <span className="whitespace-nowrap">No card required ·</span>
              <span className="whitespace-nowrap">SOC 2 Type II</span>
            </p>
          </div>
        </div>
      </Container>

      {/* Product stage */}
      <Container className="rise relative mt-10 [--d:420ms] md:mt-16">
        <div
          className="relative rounded-[20px] bg-sand/80 p-2.5 ring-1 ring-line sm:p-4 md:rounded-[28px] md:p-5 xl:rounded-[32px] xl:p-7"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(22,23,27,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(22,23,27,0.045) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        >
          <Link
            to="/app/library"
            aria-label="Open the live library"
            className="group/stage relative block overflow-hidden rounded-[12px] shadow-window ring-1 ring-ink/[0.08] md:rounded-[18px]"
          >
            {/* On phones the app is cropped at a readable scale rather than shrunk to a thumbnail */}
            <Scaled width={1192} minScale={0.54}>
              <LibraryPreview />
            </Scaled>
            <span className="pointer-events-none absolute top-4 left-1/2 hidden -translate-x-1/2 items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[12.5px] font-medium text-surface opacity-0 shadow-float transition-opacity group-hover/stage:opacity-100 md:flex">
              Open the live product <ArrowRight className="size-3.5" />
            </span>
          </Link>

          {/* Floating: approval toast — sits over the lower activity area so the selected file stays visible */}
          <div className="absolute -right-4 bottom-[40px] hidden w-[268px] rounded-2xl md:block lg:-right-8 bg-surface p-3.5 shadow-float ring-1 ring-line">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-full bg-moss-soft">
                <CheckCircle2 className="size-4 text-moss" />
              </span>
              <div className="min-w-0">
                <div className="text-[12.5px] font-semibold">Look 07 approved</div>
                <div className="text-[11px] text-mute">Mara signed off v3 · 2 of 3 reviewers</div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-line pt-2.5">
              <AvatarStack people={[people.mara, people.daniel, people.theo]} size={20} />
              <span className="font-mono text-[10px] text-faint">Due Fri 21 Feb</span>
            </div>
          </div>

          {/* Floating: shared portal */}
          <div className="absolute -bottom-10 -left-4 hidden w-[330px] md:flex lg:-left-6 items-center gap-3 rounded-2xl bg-ink p-3 text-surface shadow-float">
            <div className="grid size-14 shrink-0 grid-cols-2 gap-0.5 overflow-hidden rounded-lg">
              <img src={media.vases} alt="" className="size-full object-cover" />
              <img src={media.dunes} alt="" className="size-full object-cover" />
              <img src={media.skincare} alt="" className="size-full object-cover" />
              <img src={media.leaves} alt="" className="size-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[12.5px] font-semibold">
                <Globe2 className="size-3.5 text-[#9AA8F5]" /> Aurelia Press Kit
              </div>
              <div className="mt-0.5 text-[11px] text-white/55">
                48 assets · Link expires in 6 days
              </div>
            </div>
            <Avatar person={people.ruth} size={24} ring="ring-ink" />
          </div>
        </div>
      </Container>
    </section>
  );
}
