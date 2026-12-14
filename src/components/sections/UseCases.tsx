import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Container, SectionHeading, Serif, Tag } from "@/components/ui/primitives";
import { useDemo } from "@/components/site/Demo";
import { media } from "@/data/media";

const segments = [
  {
    id: "studios",
    label: "Creative Studios",
    summary: "Run every client project from one library, then hand off without the zip files.",
    image: media.studio,
    to: "/app/projects",
    stat: { value: "40k", label: "files migrated by Northfold in one weekend" },
    points: [
      "Client-specific workspaces and portals",
      "Project templates for repeatable setups",
      "Freelancer access that expires on its own",
    ],
    tags: ["Projects", "Shared Portals", "Templates"],
  },
  {
    id: "brand",
    label: "Brand Teams",
    summary: "Keep the brand consistent across every market, agency and channel.",
    image: media.skincare,
    to: "/app/portals",
    stat: { value: "0", label: "outdated logos in circulation after Halden launched its portal" },
    points: [
      "Brand portals with usage guidance",
      "Approved-only views for partners",
      "Rights and expiry tracking on every asset",
    ],
    tags: ["Brand Assets", "Permissions", "Usage rights"],
  },
  {
    id: "marketing",
    label: "Marketing Teams",
    summary: "Find the right campaign asset in seconds and ship it in every format.",
    image: media.moodboard,
    to: "/app/approvals",
    stat: { value: "3×", label: "faster campaign sign-off with structured reviews" },
    points: [
      "Saved searches for every channel",
      "Approval flows with due dates",
      "Crops and renditions on download",
    ],
    tags: ["Search & Filters", "Approvals", "Collections"],
  },
  {
    id: "photographers",
    label: "Photographers",
    summary: "Deliver selects beautifully and keep your archive searchable for years.",
    image: media.portrait,
    to: "/app/library?collection=aurelia",
    stat: { value: "2.1M", label: "RAW files under management by independent photographers" },
    points: [
      "Client proofing with favourites",
      "EXIF, credit and licence kept intact",
      "Watermarked previews by default",
    ],
    tags: ["File Details", "Shared Portals", "Version History"],
  },
];

export default function UseCases() {
  const [active, setActive] = useState(0);
  const seg = segments[active];
  const { openDemo } = useDemo();

  return (
    <section id="solutions" className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Solutions"
          title={
            <>
              Shaped around <Serif>your</Serif> kind of creative team.
            </>
          }
        />

        {/* Compact tabs for phones and tablets */}
        <div
          role="tablist"
          aria-label="Solutions"
          className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:-mx-8 md:px-8 lg:hidden [&::-webkit-scrollbar]:hidden"
        >
          {segments.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={s.id}
                role="tab"
                aria-selected={on}
                onClick={() => setActive(i)}
                className={`h-10 shrink-0 cursor-pointer rounded-full px-4 text-[14px] font-medium whitespace-nowrap transition-colors ${on ? "bg-ink text-surface" : "bg-surface text-ink-3 ring-1 ring-line"}`}
              >
                {s.label}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12">
          <div className="hidden flex-col lg:col-span-4 lg:flex">
            <div role="tablist" aria-label="Solutions">
              {segments.map((s, i) => {
                const on = i === active;
                return (
                  <button
                    key={s.id}
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    className={`block w-full cursor-pointer border-t py-6 text-left transition-colors ${on ? "border-ink" : "border-line hover:border-line-strong"}`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-display text-[26px] font-medium tracking-[-0.02em] transition-colors ${on ? "text-ink" : "text-faint"}`}
                      >
                        {s.label}
                      </span>
                      <span
                        className={`font-mono text-[11.5px] ${on ? "text-cobalt" : "text-faint"}`}
                      >
                        0{i + 1}
                      </span>
                    </div>
                    <p
                      className={`overflow-hidden text-[15px] leading-[1.55] text-mute transition-all duration-300 ${on ? "mt-2 max-h-20 opacity-100" : "max-h-0 opacity-0"}`}
                    >
                      {s.summary}
                    </p>
                  </button>
                );
              })}
              <div className="border-t border-line" />
            </div>
            <div className="mt-auto flex items-center gap-4 rounded-2xl bg-surface p-5 ring-1 ring-line">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cobalt-soft text-cobalt">
                <MessageCircle className="size-4.5" strokeWidth={1.75} />
              </span>
              <div>
                <div className="text-[14.5px] font-medium">Not sure which fits?</div>
                <button
                  type="button"
                  onClick={() => openDemo(`Advice for ${seg.label.toLowerCase()}`)}
                  className="group mt-0.5 inline-flex cursor-pointer items-center gap-1 text-[13.5px] text-mute hover:text-ink"
                >
                  Talk to a workflow specialist{" "}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <p className="mb-5 text-[15.5px] leading-[1.55] text-mute lg:hidden">{seg.summary}</p>
            <div
              key={seg.id}
              className="overflow-hidden rounded-[24px] bg-ink lg:relative lg:h-[560px] lg:rounded-[28px]"
            >
              <div className="relative h-[340px] sm:h-[420px] lg:absolute lg:inset-0 lg:h-auto">
                <img
                  src={seg.image}
                  alt=""
                  className="rise absolute inset-0 size-full object-cover opacity-90 [animation-duration:700ms]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />

                <div className="absolute top-4 left-4 flex flex-wrap gap-1.5 pr-4 md:top-6 md:left-6">
                  {seg.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/85 px-3 py-1 text-[11.5px] font-medium text-ink backdrop-blur"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="absolute bottom-5 left-5 text-surface md:bottom-6 md:left-6 lg:right-[388px]">
                  <div className="font-display text-[56px] leading-none font-medium tracking-[-0.04em] md:text-[72px]">
                    {seg.stat.value}
                  </div>
                  <p className="mt-2 max-w-[280px] text-[14px] leading-snug text-white/75 md:text-[14.5px]">
                    {seg.stat.label}
                  </p>
                </div>
              </div>

              <div className="p-2.5 md:p-3 lg:absolute lg:right-6 lg:bottom-6 lg:w-[340px] lg:p-0">
                <div className="rise rounded-[18px] bg-surface p-5 shadow-float [--d:120ms] lg:rounded-2xl">
                  <Tag tone="cobalt">For {seg.label.toLowerCase()}</Tag>
                  <ul className="mt-4 space-y-2.5">
                    {seg.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[13.5px] leading-snug text-ink-2">
                        <span className="mt-[7px] size-1.5 shrink-0 rounded-[2px] bg-ink" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={seg.to}
                    className="group mt-5 flex items-center gap-1.5 border-t border-line pt-4 text-[13.5px] font-medium"
                  >
                    Explore the solution{" "}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
