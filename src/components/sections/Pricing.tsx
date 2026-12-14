import { Fragment, useState } from "react";
import { Check, ChevronDown, Minus } from "lucide-react";
import { Button, Container, Reveal, SectionHeading, Serif } from "@/components/ui/primitives";
import { useDemo } from "@/components/site/Demo";

const tiers = [
  {
    name: "Starter",
    monthly: 15,
    annual: 12,
    for: "For freelancers and small teams getting organised.",
    cta: "Start free",
    features: [
      "Up to 5 members",
      "500 GB storage",
      "Libraries, collections & search",
      "3 shared links at a time",
      "Version history (30 days)",
    ],
  },
  {
    name: "Studio",
    monthly: 32,
    annual: 26,
    for: "For studios and brand teams sharing work with clients.",
    cta: "Start free",
    featured: true,
    features: [
      "Unlimited members & guests",
      "2 TB storage, then $8 / 100 GB",
      "Approvals with reviewer groups",
      "Branded portals on custom domains",
      "Rights & licence tracking",
      "Unlimited version history",
    ],
  },
  {
    name: "Enterprise",
    monthly: null,
    annual: null,
    for: "For organisations with multiple brands and strict governance.",
    cta: "Talk to sales",
    features: [
      "Everything in Studio",
      "SSO, SCIM & audit exports",
      "Multi-brand workspaces",
      "Data residency (EU / US)",
      "Dedicated success manager",
    ],
  },
];

type Cell = boolean | string;
const comparison: { group: string; rows: [string, Cell, Cell, Cell][] }[] = [
  {
    group: "Library",
    rows: [
      ["Members", "Up to 5", "Unlimited", "Unlimited"],
      ["Storage", "500 GB", "2 TB", "Custom"],
      ["Visual search & colour filters", true, true, true],
      ["Smart collections & moodboards", true, true, true],
      ["Version history", "30 days", "Unlimited", "Unlimited"],
    ],
  },
  {
    group: "Review & delivery",
    rows: [
      ["Pinned comments", true, true, true],
      ["Approvals with reviewer groups", false, true, true],
      ["Shared links", "3 active", "Unlimited", "Unlimited"],
      ["Branded portals", false, true, true],
      ["Custom portal domains", false, true, true],
    ],
  },
  {
    group: "Governance",
    rows: [
      ["Rights & licence tracking", false, true, true],
      ["SSO & SCIM", false, false, true],
      ["Audit log exports", false, false, true],
      ["Data residency", false, false, "EU / US"],
      ["Support", "Email", "Priority", "Dedicated manager"],
    ],
  },
];

function CellValue({ v }: { v: Cell }) {
  if (v === true) return <Check className="mx-auto size-4 text-cobalt" strokeWidth={2.25} />;
  if (v === false) return <Minus className="mx-auto size-4 text-line-strong" />;
  return <span className="text-[13px] text-ink-2">{v}</span>;
}

export default function Pricing() {
  const [annual, setAnnual] = useState(true);
  const [compare, setCompare] = useState(false);
  const { openDemo } = useDemo();

  return (
    <section id="pricing" className="py-16 md:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <SectionHeading
            eyebrow="Pricing"
            title={
              <>
                Simple plans that <Serif>grow with</Serif> your library.
              </>
            }
            lede="Every plan includes unlimited viewers, so clients and stakeholders never count as seats."
          />
          <div
            className="flex h-11 shrink-0 items-center rounded-full bg-surface p-1 ring-1 ring-line"
            role="group"
            aria-label="Billing period"
          >
            {[
              { label: "Monthly", value: false },
              { label: "Annual", value: true },
            ].map((o) => (
              <button
                key={o.label}
                onClick={() => setAnnual(o.value)}
                aria-pressed={annual === o.value}
                className={`flex h-9 cursor-pointer items-center gap-2 rounded-full px-4 text-[13.5px] font-medium transition-colors ${annual === o.value ? "bg-ink text-surface" : "text-mute hover:text-ink"}`}
              >
                {o.label}
                {o.value && (
                  <span
                    className={`rounded-full px-1.5 text-[10.5px] ${annual ? "bg-white/15" : "bg-cobalt-soft text-cobalt-deep"}`}
                  >
                    −20%
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:mx-auto md:mt-14 md:max-w-[560px] md:gap-5 lg:max-w-none lg:grid-cols-3">
          {tiers.map((t, i) => {
            const price = annual ? t.annual : t.monthly;
            const dark = t.featured;
            return (
              <Reveal key={t.name} delay={i * 90} className="h-full">
                <div
                  className={`relative flex h-full flex-col rounded-[24px] p-6 md:p-8 ${dark ? "bg-ink text-surface shadow-float" : "bg-surface ring-1 ring-line"}`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-[22px] font-medium tracking-[-0.02em]">
                      {t.name}
                    </h3>
                    {dark && (
                      <span className="rounded-full bg-cobalt px-2.5 py-1 text-[11px] font-medium text-white">
                        Most popular
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-2 text-[14.5px] leading-snug ${dark ? "text-white/55" : "text-mute"}`}
                  >
                    {t.for}
                  </p>

                  <div className="mt-7 flex flex-wrap items-baseline gap-x-2 gap-y-1 md:mt-8">
                    {price !== null ? (
                      <>
                        <span className="font-display text-[48px] leading-none font-medium tracking-[-0.04em] tabular-nums md:text-[56px]">
                          ${price}
                        </span>
                        {annual && (
                          <span
                            className={`font-display text-[20px] line-through ${dark ? "text-white/30" : "text-faint"}`}
                          >
                            ${t.monthly}
                          </span>
                        )}
                        <span className={`text-[14px] ${dark ? "text-white/55" : "text-mute"}`}>
                          per seat / month
                        </span>
                      </>
                    ) : (
                      <span className="font-display text-[48px] leading-none font-medium tracking-[-0.04em] md:text-[56px]">
                        Custom
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-2 h-5 font-mono text-[11px] ${dark ? "text-white/40" : "text-faint"}`}
                  >
                    {price !== null
                      ? annual
                        ? "Billed annually"
                        : "Billed monthly"
                      : "Annual agreement · volume pricing"}
                  </p>

                  {t.name === "Enterprise" ? (
                    <Button
                      variant="secondary"
                      className="mt-8 w-full"
                      onClick={() => openDemo("Enterprise plan — SSO, multi-brand workspaces")}
                    >
                      {t.cta}
                    </Button>
                  ) : (
                    <Button
                      variant={dark ? "light" : "primary"}
                      className="mt-8 w-full"
                      href="/app/dashboard"
                    >
                      {t.cta}
                    </Button>
                  )}

                  <ul
                    className={`mt-8 space-y-3 border-t pt-7 ${dark ? "border-white/10" : "border-line"}`}
                  >
                    {t.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-start gap-3 text-[14.5px] ${dark ? "text-white/80" : "text-ink-2"}`}
                      >
                        <Check
                          className={`mt-0.5 size-4 shrink-0 ${dark ? "text-[#9AA8F5]" : "text-cobalt"}`}
                          strokeWidth={2}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 rounded-2xl bg-paper-2 px-5 py-5 ring-1 ring-line sm:flex-row sm:items-center md:mx-auto md:mt-8 md:max-w-[560px] md:px-7 lg:max-w-none">
          <p className="text-[14.5px] text-ink-3">
            <span className="font-medium text-ink">
              Non-profit, education or a two-person studio?
            </span>{" "}
            We offer 50% off for qualifying teams.
          </p>
          <button
            type="button"
            onClick={() => setCompare((v) => !v)}
            aria-expanded={compare}
            aria-controls="plan-comparison"
            className="inline-flex shrink-0 cursor-pointer items-center gap-1 py-1.5 text-[14px] font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink"
          >
            {compare ? "Hide comparison" : "Compare all plans"}
            <ChevronDown className={`size-4 transition-transform ${compare ? "rotate-180" : ""}`} />
          </button>
        </div>

        {compare && (
          <div
            id="plan-comparison"
            className="pop mt-4 overflow-x-auto rounded-2xl bg-surface ring-1 ring-line md:mx-auto md:max-w-[560px] lg:max-w-none"
          >
            <table className="w-full min-w-[560px] text-left">
              <thead>
                <tr className="border-b border-line">
                  <th className="px-5 py-4 font-mono text-[11px] font-normal tracking-[0.08em] text-faint uppercase md:px-7">
                    Compare plans
                  </th>
                  {tiers.map((t) => (
                    <th
                      key={t.name}
                      className="w-[22%] px-3 py-4 text-center font-display text-[16px] font-medium"
                    >
                      {t.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((g) => (
                  <Fragment key={g.group}>
                    <tr className="bg-paper-2/60">
                      <td
                        colSpan={4}
                        className="px-5 py-2 font-mono text-[10.5px] tracking-[0.08em] text-mute uppercase md:px-7"
                      >
                        {g.group}
                      </td>
                    </tr>
                    {g.rows.map(([label, ...cells]) => (
                      <tr key={label} className="border-b border-line last:border-0">
                        <td className="px-5 py-3 text-[13.5px] text-ink-2 md:px-7">{label}</td>
                        {cells.map((c, i) => (
                          <td key={i} className="px-3 py-3 text-center">
                            <CellValue v={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Container>
    </section>
  );
}
