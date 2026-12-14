import { CheckCircle2, Clock3, CornerDownRight, MessageSquare } from "lucide-react";
import { AppWindow, Avatar, StatusTag } from "@/components/ui/primitives";
import { media, people } from "@/data/media";

const reviewers = [
  { person: people.mara, role: "Creative Director", status: "approved" as const },
  { person: people.daniel, role: "Brand, Halden & Co.", status: "approved" as const },
  { person: people.theo, role: "Legal & Rights", status: "review" as const },
];

export default function ApprovalPreview() {
  return (
    <AppWindow title="chroma.app/northfold/approvals/serum-hero">
      <div className="flex h-[520px]">
        <div className="flex min-w-0 flex-1 flex-col border-r border-line p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-mono text-[10px] tracking-[0.06em] text-faint uppercase">
                Approval · Halden Skincare launch
              </div>
              <div className="mt-1 text-[14px] font-semibold">Serum_Hero_Sage.psd</div>
            </div>
            <span className="flex h-7 items-center rounded-md bg-slate p-0.5 text-[11px]">
              <span className="rounded-[5px] bg-surface px-2.5 py-1 font-medium shadow-sm">
                Compare
              </span>
              <span className="px-2.5 py-1 text-mute">Single</span>
            </span>
          </div>

          {/* Side-by-side compare */}
          <div className="relative mt-4 flex-1 overflow-hidden rounded-xl bg-slate">
            <img src={media.skincare} alt="" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden">
              <img
                src={media.skincare}
                alt=""
                className="absolute inset-0 h-full w-[200%] max-w-none object-cover saturate-[0.55] sepia-[0.25]"
              />
            </div>
            <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-white" />
            <span className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[11px] shadow-float">
              ⇆
            </span>
            <span className="absolute top-3 left-3 rounded-md bg-ink/70 px-2 py-0.5 font-mono text-[10px] text-white">
              v4
            </span>
            <span className="absolute top-3 right-3 rounded-md bg-cobalt px-2 py-0.5 font-mono text-[10px] text-white">
              v5 · current
            </span>
            <span className="absolute bottom-[34%] left-[64%] flex size-6 items-center justify-center rounded-full rounded-bl-none bg-clay text-[10px] font-semibold text-white ring-2 ring-white">
              2
            </span>
          </div>

          {/* Version timeline */}
          <div className="mt-4 flex items-center">
            {["v1", "v2", "v3", "v4", "v5"].map((v, i) => (
              <div key={v} className="flex flex-1 items-center last:flex-none">
                <div className="flex flex-col items-center gap-1">
                  <span
                    className={`size-2.5 rounded-full ${i === 4 ? "bg-cobalt ring-4 ring-cobalt-soft" : i === 3 ? "bg-ink" : "bg-line-strong"}`}
                  />
                  <span className={`font-mono text-[9.5px] ${i >= 3 ? "text-ink" : "text-faint"}`}>
                    {v}
                  </span>
                </div>
                {i < 4 && <span className="mx-1 mb-4 h-px flex-1 bg-line-strong" />}
              </div>
            ))}
          </div>
        </div>

        <div className="flex w-[260px] shrink-0 flex-col p-4">
          <div className="flex items-center justify-between text-[11.5px]">
            <span className="font-semibold">Reviewers</span>
            <span className="flex items-center gap-1 font-mono text-[10px] text-clay">
              <Clock3 className="size-3" /> Due Fri 21 Feb
            </span>
          </div>
          <div className="mt-3 space-y-2.5">
            {reviewers.map((r) => (
              <div key={r.person.initials} className="flex items-center gap-2.5">
                <Avatar person={r.person} size={26} />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[11.5px] font-medium">{r.person.name}</div>
                  <div className="truncate text-[10px] text-mute">{r.role}</div>
                </div>
                <StatusTag status={r.status} />
              </div>
            ))}
          </div>

          <div className="mt-5 border-t border-line pt-4">
            <div className="flex items-center gap-1.5 text-[11.5px] font-semibold">
              <MessageSquare className="size-3.5" /> Thread{" "}
              <span className="font-normal text-faint">· pin 2</span>
            </div>
            <div className="mt-3 space-y-3">
              <div className="flex gap-2">
                <Avatar person={people.daniel} size={20} />
                <p className="text-[11px] leading-snug text-ink-3">
                  <b className="font-medium text-ink">Daniel</b> Can we warm the shadow on the
                  dropper? It reads a bit cold next to the jar.
                </p>
              </div>
              <div className="flex gap-2 pl-4">
                <CornerDownRight className="mt-0.5 size-3 shrink-0 text-faint" />
                <Avatar person={people.ines} size={20} />
                <p className="text-[11px] leading-snug text-ink-3">
                  <b className="font-medium text-ink">Inès</b> Done in v5 — also lifted the sage by
                  4%.
                </p>
              </div>
              <div className="flex items-center gap-1.5 pl-4 text-[10.5px] text-moss">
                <CheckCircle2 className="size-3.5" /> Resolved by Daniel
              </div>
            </div>
          </div>

          <div className="mt-auto grid grid-cols-2 gap-2">
            <span className="flex h-8 items-center justify-center rounded-lg text-[11.5px] font-medium ring-1 ring-line-strong">
              Request changes
            </span>
            <span className="flex h-8 items-center justify-center rounded-lg bg-ink text-[11.5px] font-medium text-white">
              Approve v5
            </span>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}
