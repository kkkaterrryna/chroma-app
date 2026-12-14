import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight, Check } from "lucide-react";
import ApprovalPreview from "@/components/product/ApprovalPreview";
import MoodboardPreview from "@/components/product/MoodboardPreview";
import PortalPreview from "@/components/product/PortalPreview";
import { Container, Eyebrow, Reveal, Scaled, Serif } from "@/components/ui/primitives";

function Block({
  eyebrow,
  title,
  copy,
  points,
  link,
  to,
  visual,
  reverse = false,
}: {
  eyebrow: string;
  title: ReactNode;
  copy: string;
  points: string[];
  link: string;
  to: string;
  visual: ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
      <Reveal className={`lg:col-span-5 ${reverse ? "lg:order-2 lg:pl-12" : "lg:pr-12"}`}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="mt-4 font-display text-[30px] leading-[1.08] md:mt-5 md:text-[36px] lg:text-[40px] lg:leading-[1.05] font-medium tracking-[-0.03em] text-balance">
          {title}
        </h3>
        <p className="mt-4 text-[16px] leading-[1.65] text-mute md:mt-5 md:text-[16.5px]">{copy}</p>
        <ul className="mt-6 space-y-3 border-t border-line pt-6 md:mt-7">
          {points.map((p) => (
            <li key={p} className="flex gap-3 text-[15px] text-ink-2">
              <span className="mt-[3px] flex size-[18px] shrink-0 items-center justify-center rounded-full bg-cobalt-soft text-cobalt">
                <Check className="size-3" strokeWidth={2.5} />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <Link
          to={to}
          className="group mt-6 inline-flex items-center gap-1.5 py-2 text-[14.5px] font-medium text-ink"
        >
          {link}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Reveal>
      <Reveal delay={120} className={`min-w-0 lg:col-span-7 ${reverse ? "lg:order-1" : ""}`}>
        <Link
          to={to}
          aria-label={link}
          className="block rounded-[20px] bg-sand/70 p-3 ring-1 ring-line transition-shadow hover:shadow-card sm:p-5 md:rounded-[28px] md:p-6"
        >
          <Scaled width={666}>{visual}</Scaled>
        </Link>
      </Reveal>
    </div>
  );
}

export default function DeepDive() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <Reveal className="mx-auto max-w-[760px] text-center">
          <Eyebrow>Inside CHROMA</Eyebrow>
          <h2 className="mt-4 font-display text-[34px] leading-[1.04] md:mt-5 md:text-[44px] lg:text-[52px] lg:leading-[1.02] font-medium tracking-[-0.035em] text-balance">
            Built for how creative teams <Serif>actually</Serif> work.
          </h2>
          <p className="mx-auto mt-4 max-w-[580px] text-[16px] leading-[1.6] text-mute md:mt-5 md:text-[17.5px]">
            Direction, review and delivery happen in the same place as the files themselves. No
            exports, no screenshots, no version guessing.
          </p>
        </Reveal>

        <div className="mt-14 space-y-20 md:mt-24 md:space-y-28 lg:space-y-36">
          <Block
            eyebrow="Collections & moodboards"
            title={<>Set the direction before the first frame is shot.</>}
            copy="Pull references from your library onto an open canvas. Arrange, annotate and extract palettes together in real time — then turn the board into the shot list."
            points={[
              "Live multiplayer canvas with comments",
              "Palettes extracted from any image",
              "Smart rules keep collections current",
            ]}
            link="Open a moodboard"
            to="/app/collections/quiet"
            visual={<MoodboardPreview />}
          />
          <Block
            reverse
            eyebrow="Approvals & version history"
            title={<>Approvals with a paper trail, not an inbox.</>}
            copy="Every new upload stacks as a version on the same asset. Reviewers compare side by side, pin feedback to the pixel and sign off — and everyone can see exactly what was approved, by whom, and when."
            points={[
              "Side-by-side and overlay comparison",
              "Reviewer groups with due dates",
              "Full audit log on every asset",
            ]}
            link="Try an approval"
            to="/app/approvals?request=ap-1"
            visual={<ApprovalPreview />}
          />
          <Block
            eyebrow="Shared portals"
            title={<>A brand portal partners will actually use.</>}
            copy="Publish a curated, on-brand hub for agencies, retailers and press. It updates the moment you approve a new version, so outdated logos stop circulating."
            points={[
              "Custom domain and your own branding",
              "Passwords, expiry and download rules",
              "See who downloaded what, and when",
            ]}
            link="Build a portal"
            to="/app/portals"
            visual={<PortalPreview />}
          />
        </div>
      </Container>
    </section>
  );
}
