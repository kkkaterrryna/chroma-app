import { BarChart3, CalendarClock, Download, Droplets, KeyRound, Lock } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { AppWindow } from "@/components/ui/primitives";
import { media } from "@/data/media";

const halden = { forest: "#23362B", bone: "#ECE6D8", clay: "#B5643F", sage: "#9DAA94" };

function HaldenMark({ color }: { color: string }) {
  return (
    <span className="flex items-center gap-1.5" style={{ color }}>
      <svg viewBox="0 0 20 20" className="size-4" fill="currentColor">
        <rect x="2" y="2" width="5" height="16" rx="1" />
        <rect x="13" y="2" width="5" height="16" rx="1" />
        <rect x="7" y="8" width="6" height="4" />
      </svg>
      <span className="font-display text-[13px] font-semibold tracking-[0.08em]">HALDEN</span>
    </span>
  );
}

export default function PortalPreview() {
  return (
    <div className="relative">
      <AppWindow title="brand.halden.co">
        <div className="overflow-hidden pb-5" style={{ background: "#F7F4EE" }}>
          <div className="flex h-12 items-center border-b border-black/[0.06] px-5">
            <HaldenMark color={halden.forest} />
            <nav className="ml-8 flex gap-5 text-[11.5px] text-ink-3">
              <span className="font-medium text-ink">Logos</span>
              <span>Colour</span>
              <span>Typography</span>
              <span>Photography</span>
              <span>Guidelines</span>
            </nav>
            <span className="ml-auto flex items-center gap-1.5 font-mono text-[9.5px] text-faint">
              <LogoMark size={11} /> Shared via CHROMA
            </span>
          </div>

          <div className="px-5 pt-5">
            <div
              className="font-display text-[22px] font-medium tracking-[-0.02em]"
              style={{ color: halden.forest }}
            >
              Halden Brand Kit <span className="text-faint">2025</span>
            </div>
            <p className="mt-1 text-[11.5px] text-mute">
              Approved assets for partners, press and agencies. Always the latest version.
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {[
                { bg: halden.forest, fg: halden.bone, label: "Primary — Reversed" },
                { bg: halden.bone, fg: halden.forest, label: "Primary — Positive" },
                { bg: halden.clay, fg: "#FFF8F0", label: "Seasonal — Clay" },
              ].map((l) => (
                <div key={l.label} className="overflow-hidden rounded-lg ring-1 ring-black/[0.06]">
                  <div
                    className="flex h-[88px] items-center justify-center"
                    style={{ background: l.bg }}
                  >
                    <HaldenMark color={l.fg} />
                  </div>
                  <div className="flex items-center justify-between bg-white px-2.5 py-1.5">
                    <span className="text-[10px] text-ink-3">{l.label}</span>
                    <Download className="size-3 text-mute" />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-2.5 grid grid-cols-[1.2fr_1fr] gap-2.5">
              <div className="rounded-lg bg-white p-3 ring-1 ring-black/[0.06]">
                <div className="text-[10.5px] font-medium">Colour</div>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {[
                    ["Forest", halden.forest],
                    ["Bone", halden.bone],
                    ["Clay", halden.clay],
                    ["Sage", halden.sage],
                  ].map(([n, c]) => (
                    <div key={n}>
                      <div
                        className="h-10 rounded-md ring-1 ring-black/[0.05]"
                        style={{ background: c }}
                      />
                      <div className="mt-1 text-[9.5px] font-medium">{n}</div>
                      <div className="font-mono text-[8.5px] text-faint">{c}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative overflow-hidden rounded-lg ring-1 ring-black/[0.06]">
                <img
                  src={media.skincare}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                />
                <span className="absolute bottom-2 left-2 rounded bg-white/85 px-1.5 py-0.5 text-[9.5px] font-medium backdrop-blur">
                  Photography · 48
                </span>
              </div>
            </div>

            <div className="mt-2.5 flex items-center justify-between rounded-lg bg-white px-3 py-2.5 ring-1 ring-black/[0.06]">
              <div className="flex items-baseline gap-3">
                <span
                  className="font-display text-[22px] font-semibold"
                  style={{ color: halden.forest }}
                >
                  Aa
                </span>
                <span className="text-[10.5px] text-ink-3">
                  Halden Grotesk · Regular, Medium, Bold
                </span>
              </div>
              <Download className="size-3.5 text-mute" />
            </div>

            <div className="mt-2.5 flex items-center gap-3 rounded-lg bg-white px-3 py-2.5 ring-1 ring-black/[0.06]">
              <span
                className="flex h-8 w-7 items-center justify-center rounded-[4px] font-mono text-[8px] font-medium text-white"
                style={{ background: halden.forest }}
              >
                PDF
              </span>
              <div>
                <div className="text-[11px] font-medium">Brand Guidelines 2025</div>
                <div className="text-[10px] text-mute">48 pages · Updated 3 days ago</div>
              </div>
            </div>
          </div>
        </div>
      </AppWindow>

      {/* Link settings floating panel */}
      <div className="absolute -right-10 -bottom-8 w-[256px] rounded-2xl bg-surface p-4 shadow-float ring-1 ring-line">
        <div className="flex items-center justify-between">
          <span className="text-[12px] font-semibold">Link settings</span>
          <span className="flex h-4 w-7 items-center rounded-full bg-cobalt p-0.5">
            <span className="ml-auto size-3 rounded-full bg-white" />
          </span>
        </div>
        <div className="mt-3 space-y-2.5 text-[11px]">
          {[
            { icon: KeyRound, label: "Access", value: "Password" },
            { icon: CalendarClock, label: "Expires", value: "30 Apr 2025" },
            { icon: Download, label: "Downloads", value: "Original + web" },
            { icon: Droplets, label: "Watermark previews", value: "On" },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon className="size-3.5 text-mute" strokeWidth={1.75} />
              <span className="text-ink-3">{label}</span>
              <span className="ml-auto font-medium">{value}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-lg bg-cobalt-mist px-2.5 py-2 text-[10.5px] text-cobalt-deep">
          <BarChart3 className="size-3.5 shrink-0" /> 214 downloads this month
        </div>
        <div className="mt-2 flex items-center gap-1.5 font-mono text-[9.5px] text-faint">
          <Lock className="size-3 shrink-0" /> View-only · no edit rights
        </div>
      </div>
    </div>
  );
}
