import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Inbox,
  RotateCcw,
  SplitSquareHorizontal,
} from "lucide-react";
import { Avatar, StatusTag } from "@/components/ui/primitives";
import { people } from "@/data/media";
import AssetVisual from "../AssetVisual";
import { CommentThread } from "../AssetPanel";
import { PageHeader } from "../AppLayout";
import { ME, type ApprovalRequest, type Asset, type Decision } from "../data";
import { useStore } from "../store";
import { AppButton, EmptyState, Segmented, Tabs } from "../ui";

type Queue = "mine" | "others" | "done";

const decisionDot: Record<Decision, string> = {
  approved: "bg-moss",
  changes: "bg-clay",
  pending: "bg-faint",
};

function queueOf(r: ApprovalRequest): Queue {
  if (r.closed) return "done";
  return r.reviewers.some((v) => v.person === ME && v.decision === "pending") ? "mine" : "others";
}

function Due({ r }: { r: ApprovalRequest }) {
  const tone = r.closed
    ? "text-faint"
    : r.dueState === "overdue"
      ? "text-clay"
      : r.dueState === "soon"
        ? "text-amber"
        : "text-mute";
  return (
    <span className={`inline-flex items-center gap-1 font-mono text-[10.5px] ${tone}`}>
      <Clock className="size-3" />
      {r.dueState === "overdue" && !r.closed ? "Overdue · " : ""}
      {r.due}
    </span>
  );
}

function ReviewerStack({ r, size = 22 }: { r: ApprovalRequest; size?: number }) {
  return (
    <span className="flex -space-x-1">
      {r.reviewers.map((v) => (
        <span key={v.person} className="relative" title={`${people[v.person].name}: ${v.decision}`}>
          <Avatar person={people[v.person]} size={size} />
          {v.decision !== "pending" && (
            <span
              className={`absolute -right-0.5 -bottom-0.5 size-2 rounded-full ring-2 ring-surface ${decisionDot[v.decision]}`}
            />
          )}
        </span>
      ))}
    </span>
  );
}

function Compare({ asset }: { asset: Asset }) {
  const [mode, setMode] = useState<"split" | "swipe" | "single">(
    asset.version > 1 ? "swipe" : "single",
  );
  const [pos, setPos] = useState(50);
  const prev = Math.max(1, asset.version - 1);

  return (
    <div className="flex h-full min-h-[360px] flex-col rounded-2xl bg-sand/60 ring-1 ring-line">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-2">
        <div className="flex min-w-0 items-center gap-2 text-[12px] text-mute">
          <SplitSquareHorizontal className="size-3.5 shrink-0" />
          {mode === "single" ? (
            <span className="truncate">
              v{asset.version} · {asset.versionNotes[asset.version - 1]}
            </span>
          ) : (
            <span className="truncate">
              v{prev} → v{asset.version} · {asset.versionNotes[asset.version - 1]}
            </span>
          )}
        </div>
        <Segmented
          label="Compare mode"
          size="sm"
          value={mode}
          onChange={setMode}
          options={[
            { value: "swipe", label: "Swipe" },
            { value: "split", label: "Side by side" },
            { value: "single", label: "Single" },
          ]}
        />
      </div>

      <div className="min-h-0 flex-1 p-4 md:p-6" style={{ containerType: "size" }}>
        {mode === "split" ? (
          <div className="grid size-full grid-cols-2 gap-4">
            {[prev, asset.version].map((v) => (
              <div key={v} className="flex min-h-0 flex-col items-center">
                <span className="mb-2 font-mono text-[11px] text-faint">
                  v{v}
                  {v === asset.version ? " · latest" : ""}
                </span>
                <div
                  className="flex min-h-0 w-full flex-1 items-center justify-center"
                  style={{ containerType: "size" }}
                >
                  <div
                    className="shadow-window"
                    style={{
                      aspectRatio: asset.aspect,
                      width: `min(100cqw, calc(100cqh * ${asset.aspect}))`,
                    }}
                  >
                    <AssetVisual
                      asset={asset}
                      version={v}
                      showPlay={false}
                      className="size-full rounded-[4px]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex size-full items-center justify-center">
            <div
              className="relative overflow-hidden rounded-[4px] shadow-window select-none"
              style={{
                aspectRatio: asset.aspect,
                width: `min(100cqw, calc(100cqh * ${asset.aspect}))`,
              }}
            >
              <AssetVisual
                asset={asset}
                version={mode === "single" ? asset.version : prev}
                showPlay={false}
                className="size-full"
              />
              {mode === "swipe" && (
                <>
                  <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
                    <AssetVisual asset={asset} showPlay={false} className="size-full" />
                  </div>
                  <div
                    className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.08)]"
                    style={{ left: `${pos}%` }}
                  >
                    <span className="absolute top-1/2 left-1/2 flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white font-mono text-[10px] text-ink shadow-float">
                      ⇆
                    </span>
                  </div>
                  <span className="absolute top-2 left-2 rounded bg-ink/70 px-1.5 py-0.5 font-mono text-[10px] text-white">
                    v{prev}
                  </span>
                  <span className="absolute top-2 right-2 rounded bg-cobalt px-1.5 py-0.5 font-mono text-[10px] text-white">
                    v{asset.version}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={pos}
                    onChange={(e) => setPos(Number(e.target.value))}
                    aria-label="Comparison position"
                    className="absolute inset-0 size-full cursor-ew-resize opacity-0"
                  />
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Review({ r, onBack }: { r: ApprovalRequest; onBack: () => void }) {
  const { getAsset, getCollection, decide } = useStore();
  const asset = getAsset(r.assetId)!;
  const [mode, setMode] = useState<"idle" | "changes">("idle");
  const [note, setNote] = useState("");
  const mine = r.reviewers.find((v) => v.person === ME);
  const pending = r.reviewers.filter((v) => v.decision === "pending");
  const approvedCount = r.reviewers.filter((v) => v.decision === "approved").length;
  const col = getCollection(asset.collection);

  useEffect(() => {
    setMode("idle");
    setNote("");
  }, [r.id]);

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-4 py-3 md:px-6">
        <button
          type="button"
          onClick={onBack}
          className="-ml-1 flex cursor-pointer items-center gap-1 text-[12.5px] text-mute hover:text-ink lg:hidden"
        >
          <ArrowLeft className="size-4" /> Queue
        </button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="truncate text-[15px] font-semibold">{asset.name}</h2>
            <span className="font-mono text-[11px] text-faint">v{asset.version}</span>
            <StatusTag status={asset.status} />
          </div>
          {col && (
            <div className="mt-0.5 flex items-center gap-1.5 text-[12px] text-mute">
              <i className="size-2 rounded-[3px]" style={{ background: col.colour }} /> {col.name}
            </div>
          )}
        </div>
        <Link
          to={`/app/library/${asset.id}`}
          className="ml-auto inline-flex items-center gap-1 text-[12.5px] font-medium text-ink-3 hover:text-ink"
        >
          Open in viewer <ArrowUpRight className="size-3.5" />
        </Link>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto xl:grid-cols-[1fr_340px] xl:overflow-hidden">
        <div className="min-h-[420px] p-4 md:p-6 xl:min-h-0">
          <Compare key={`${asset.id}-${asset.version}`} asset={asset} />
        </div>

        <div className="flex min-h-0 flex-col border-line xl:border-l">
          <div className="min-h-0 flex-1 space-y-6 p-4 md:p-5 xl:overflow-y-auto">
            <div className="rounded-xl bg-surface p-4 ring-1 ring-line">
              <div className="flex items-center gap-2.5">
                <Avatar person={people[r.requestedBy]} size={28} />
                <div className="min-w-0 flex-1 text-[12.5px]">
                  <span className="font-medium">{people[r.requestedBy].name}</span>
                  <span className="text-mute"> requested review · {r.requestedAt}</span>
                </div>
              </div>
              <p className="mt-3 text-[13px] leading-[1.55] text-ink-2">{r.message}</p>
              <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
                <Due r={r} />
                <span className="font-mono text-[10.5px] text-faint">
                  {approvedCount} of {r.reviewers.length} approved
                </span>
              </div>
            </div>

            <div>
              <div className="mb-2 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                Reviewers
              </div>
              <ul className="space-y-1.5">
                {r.reviewers.map((v) => (
                  <li key={v.person} className="flex items-center gap-2.5 rounded-lg px-1 py-1.5">
                    <Avatar person={people[v.person]} size={26} />
                    <span className="min-w-0 flex-1 truncate text-[12.5px]">
                      {people[v.person].name}
                      {v.person === ME && <span className="text-faint"> (you)</span>}
                    </span>
                    {v.decision === "approved" && (
                      <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-moss">
                        <CheckCircle2 className="size-3.5" /> Approved
                      </span>
                    )}
                    {v.decision === "changes" && (
                      <span className="inline-flex items-center gap-1 text-[11.5px] font-medium text-clay">
                        <RotateCcw className="size-3.5" /> Changes
                      </span>
                    )}
                    {v.decision === "pending" && (
                      <span className="text-[11.5px] text-faint">Waiting</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="mb-3 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                Discussion
              </div>
              <CommentThread asset={asset} compact />
            </div>
          </div>

          {/* Decision bar */}
          <div className="shrink-0 border-t border-line bg-surface p-4">
            {r.closed ? (
              <div
                className={`flex items-center gap-2.5 rounded-xl p-3 text-[12.5px] ${asset.status === "changes" ? "bg-clay-soft text-clay" : "bg-moss-soft text-moss"}`}
              >
                {asset.status === "changes" ? (
                  <RotateCcw className="size-4" />
                ) : (
                  <CheckCircle2 className="size-4" />
                )}
                <span className="font-medium">
                  {asset.status === "changes"
                    ? "Closed — changes requested"
                    : `Closed — approved by all ${r.reviewers.length} reviewers`}
                </span>
              </div>
            ) : mine?.decision === "pending" ? (
              mode === "changes" ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (note.trim()) decide(r.id, "changes", note.trim());
                  }}
                >
                  <label htmlFor="changes-note" className="text-[12px] font-medium">
                    What needs to change?
                  </label>
                  <textarea
                    id="changes-note"
                    autoFocus
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Be specific — this is sent to the uploader and added to the thread."
                    className="mt-1.5 w-full resize-none rounded-lg bg-paper p-2.5 text-[12.5px] ring-1 ring-line placeholder:text-faint focus:ring-ink/30 focus:outline-none"
                  />
                  <div className="mt-2 flex justify-end gap-2">
                    <AppButton variant="ghost" onClick={() => setMode("idle")}>
                      Cancel
                    </AppButton>
                    <AppButton type="submit" variant="danger" disabled={!note.trim()}>
                      Send back
                    </AppButton>
                  </div>
                </form>
              ) : (
                <div className="flex gap-2">
                  <AppButton className="flex-1" onClick={() => setMode("changes")}>
                    <RotateCcw className="size-3.5" /> Request changes
                  </AppButton>
                  <AppButton
                    className="flex-1"
                    variant="primary"
                    onClick={() => decide(r.id, "approved")}
                  >
                    <CheckCircle2 className="size-3.5" /> Approve v{asset.version}
                  </AppButton>
                </div>
              )
            ) : (
              <div className="flex items-center gap-2.5 rounded-xl bg-paper p-3 text-[12.5px] text-ink-3 ring-1 ring-line">
                <CheckCircle2 className="size-4 shrink-0 text-moss" />
                <span>
                  {mine
                    ? "You approved. "
                    : "You're not a reviewer on this one. "}
                  Waiting on{" "}
                  {pending.map((v) => people[v.person].name.split(" ")[0]).join(" and ")}.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Approvals() {
  const { approvals, getAsset } = useStore();
  const [params, setParams] = useSearchParams();
  const requested = params.get("request");
  const initialQueue = requested
    ? queueOf(approvals.find((r) => r.id === requested) ?? approvals[0])
    : "mine";
  const [queue, setQueue] = useState<Queue>(initialQueue);
  const [mobileOpen, setMobileOpen] = useState(!!requested);

  const counts = useMemo(
    () => ({
      mine: approvals.filter((r) => queueOf(r) === "mine").length,
      others: approvals.filter((r) => queueOf(r) === "others").length,
      done: approvals.filter((r) => queueOf(r) === "done").length,
    }),
    [approvals],
  );
  const list = approvals.filter((r) => queueOf(r) === queue);
  const selectedId =
    requested && approvals.some((r) => r.id === requested) ? requested : list[0]?.id;
  const selected = approvals.find((r) => r.id === selectedId);
  const overdue = approvals.filter((r) => !r.closed && r.dueState === "overdue").length;

  const select = (id: string) => {
    setParams({ request: id }, { replace: true });
    setMobileOpen(true);
  };

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Approvals"
        meta={
          <>
            <span>{counts.mine} waiting on you</span>
            {overdue > 0 && (
              <>
                <span className="text-line-strong">·</span>
                <span className="text-clay">{overdue} overdue</span>
              </>
            )}
            <span className="text-line-strong">·</span>
            <span>Median sign-off 1.4 days</span>
          </>
        }
      >
        <Tabs
          value={queue}
          onChange={(v) => {
            setQueue(v);
            setParams({}, { replace: true });
            setMobileOpen(false);
          }}
          tabs={[
            { value: "mine", label: "Needs my review", count: counts.mine },
            { value: "others", label: "Waiting on others", count: counts.others },
            { value: "done", label: "Completed", count: counts.done },
          ]}
        />
      </PageHeader>

      <div className="flex min-h-0 flex-1">
        <div
          className={`w-full shrink-0 overflow-y-auto border-line lg:block lg:w-[360px] lg:border-r ${mobileOpen && selected ? "hidden" : "block"}`}
        >
          {list.length === 0 ? (
            <EmptyState
              icon={<Inbox className="size-5" strokeWidth={1.75} />}
              title={queue === "mine" ? "You're all caught up" : "Nothing here"}
              body={
                queue === "mine"
                  ? "New review requests will appear here. We'll also nudge you by email before anything is due."
                  : "No requests in this queue right now."
              }
            />
          ) : (
            <ul className="space-y-1.5 p-3">
              {list.map((r) => {
                const a = getAsset(r.assetId)!;
                const on = r.id === selectedId;
                return (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => select(r.id)}
                      aria-current={on}
                      className={`flex w-full cursor-pointer gap-3 rounded-xl p-2.5 text-left transition-colors ${on ? "bg-surface shadow-card ring-1 ring-cobalt/35" : "ring-1 ring-transparent hover:bg-surface hover:ring-line"}`}
                    >
                      <AssetVisual
                        asset={a}
                        showPlay={false}
                        className="size-14 shrink-0 rounded-lg ring-1 ring-ink/5"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="truncate text-[13px] font-medium">{a.name}</span>
                          <span className="font-mono text-[10.5px] text-faint">v{a.version}</span>
                        </div>
                        <div className="mt-0.5 truncate text-[11.5px] text-mute">
                          {people[r.requestedBy].name.split(" ")[0]} · {r.requestedAt}
                        </div>
                        <div className="mt-2 flex items-center justify-between">
                          <Due r={r} />
                          <ReviewerStack r={r} size={18} />
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className={`min-w-0 flex-1 ${mobileOpen && selected ? "block" : "hidden lg:block"}`}>
          {selected ? (
            <Review r={selected} onBack={() => setMobileOpen(false)} />
          ) : (
            <EmptyState
              icon={<CheckCircle2 className="size-5" />}
              title="Select a request"
              body="Pick an item from the queue to compare versions and leave your decision."
            />
          )}
        </div>
      </div>
    </div>
  );
}
