import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Link, useParams } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Columns2,
  Download,
  History,
  MessageSquarePlus,
  Minus,
  Plus,
  Scan,
  Share2,
  Star,
  Upload,
} from "lucide-react";
import { Avatar, StatusTag, Tag } from "@/components/ui/primitives";
import { people } from "@/data/media";
import AssetVisual from "../AssetVisual";
import { CommentThread, Palette, TagEditor } from "../AssetPanel";
import { ME, formatSize, kindLabel, rightsLabel, type Asset } from "../data";
import { useStore } from "../store";
import { AppButton, EmptyState, IconButton, Menu, MenuItem, MetaRow, Tabs } from "../ui";

/** Sizes an asset to fit its container exactly, so comment pins stay anchored in percent. */
function Fitted({
  asset,
  version,
  zoom,
  children,
}: {
  asset: Asset;
  version: number;
  zoom: number;
  children?: ReactNode;
}) {
  const style: CSSProperties = {
    aspectRatio: asset.aspect,
    width: `min(100cqw, calc(100cqh * ${asset.aspect}))`,
    transform: `scale(${zoom})`,
  };
  return (
    <div className="flex size-full items-center justify-center" style={{ containerType: "size" }}>
      <div className="relative shadow-window transition-transform duration-300" style={style}>
        <AssetVisual
          asset={asset}
          version={version}
          fit="cover"
          className="size-full rounded-[4px] bg-white"
        />
        {children}
      </div>
    </div>
  );
}

export default function AssetDetail() {
  const { assetId } = useParams();
  const {
    getAsset,
    getCollection,
    toggleFavourite,
    requestApproval,
    approvals,
    notify,
    download,
    copyLink,
    addVersion,
    addComment,
  } = useStore();
  const asset = getAsset(assetId ?? "");
  const [version, setVersion] = useState(asset?.version ?? 1);
  const [compare, setCompare] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [commenting, setCommenting] = useState(false);
  const [showPins, setShowPins] = useState(true);
  const [draftPin, setDraftPin] = useState<{ x: number; y: number } | null>(null);
  const [draft, setDraft] = useState("");
  const [tab, setTab] = useState<"details" | "comments" | "activity">("comments");
  const versionInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setVersion(asset?.version ?? 1);
    setCompare(false);
    setZoom(1);
  }, [assetId, asset?.version]);

  if (!asset) {
    return (
      <EmptyState
        icon={<Scan className="size-5" />}
        title="Asset not found"
        body="It may have been moved or deleted. Check the activity log or search the library."
        action={
          <Link to="/app/library" className="text-[13px] font-medium underline">
            Back to library
          </Link>
        }
      />
    );
  }

  const col = getCollection(asset.collection);
  const openRequest = approvals.find((r) => r.assetId === asset.id && !r.closed);
  const pins = asset.comments.filter((c) => c.pin && !c.resolved && c.version === version);
  const isLatest = version === asset.version;
  const canPin = !compare && zoom === 1;

  const submitPin = () => {
    if (!draftPin || !draft.trim()) return;
    addComment(asset.id, draft, draftPin);
    setDraft("");
    setDraftPin(null);
    setCommenting(false);
    setTab("comments");
  };

  const activity = [
    ...asset.comments.map((c) => ({
      who: c.by,
      what: `commented on v${c.version}`,
      detail: c.text,
      when: c.when,
    })),
    ...asset.versionNotes
      .map((note, i) => ({
        who: asset.owner,
        what: `uploaded v${i + 1}`,
        detail: note,
        when: i === asset.version - 1 ? asset.updated : `${asset.version - i} revisions ago`,
      }))
      .reverse(),
  ];

  return (
    <div className="flex h-full flex-col overflow-y-auto lg:overflow-hidden">
      <input
        ref={versionInput}
        type="file"
        accept="image/*"
        hidden
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) addVersion(asset.id, file);
          e.target.value = "";
        }}
      />
      {/* Viewer header */}
      <div className="flex min-h-14 shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-4 py-2 md:px-5">
        <Link
          to={col ? `/app/library?collection=${col.id}` : "/app/library"}
          className="flex items-center gap-1.5 text-[12.5px] text-mute hover:text-ink"
        >
          <ArrowLeft className="size-4" />
          <span className="hidden max-w-[180px] truncate sm:inline">
            {col?.name ?? "Library"}
          </span>
        </Link>
        <span className="hidden h-5 w-px bg-line sm:block" />
        <div className="flex min-w-0 items-center gap-2">
          <h1 className="truncate text-[14px] font-semibold">
            {asset.name}
            <span className="font-normal text-faint">.{asset.ext.toLowerCase()}</span>
          </h1>
          <Menu
            width={260}
            trigger={({ toggle, open }) => (
              <button
                type="button"
                onClick={toggle}
                aria-expanded={open}
                className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-md bg-surface px-2 font-mono text-[11px] ring-1 ring-line hover:ring-line-strong"
              >
                v{version}
                <ChevronDown className="size-3 text-faint" />
              </button>
            )}
          >
            {(close) =>
              Array.from({ length: asset.version }, (_, i) => asset.version - i).map((v) => (
                <MenuItem
                  key={v}
                  selected={v === version}
                  onClick={() => {
                    setVersion(v);
                    close();
                  }}
                  hint={v === asset.version ? "latest" : undefined}
                >
                  <span className="truncate">
                    v{v} · {asset.versionNotes[v - 1]}
                  </span>
                </MenuItem>
              ))
            }
          </Menu>
          <StatusTag status={asset.status} />
        </div>

        <div className="ml-auto flex items-center gap-1">
          <IconButton
            label={asset.favourite ? "Remove from favourites" : "Add to favourites"}
            onClick={() => toggleFavourite(asset.id)}
          >
            <Star
              className={`size-4 ${asset.favourite ? "fill-amber text-amber" : ""}`}
              strokeWidth={1.75}
            />
          </IconButton>
          <IconButton
            label="Compare with previous version"
            active={compare}
            disabled={asset.version < 2}
            onClick={() => {
              setCompare(!compare);
              setCommenting(false);
              setDraftPin(null);
            }}
          >
            <Columns2 className="size-4" strokeWidth={1.75} />
          </IconButton>
          <IconButton label="Download" onClick={() => download(asset, version)}>
            <Download className="size-4" strokeWidth={1.75} />
          </IconButton>
          <IconButton label="Copy link" onClick={() => copyLink(`/app/library/${asset.id}`)}>
            <Share2 className="size-4" strokeWidth={1.75} />
          </IconButton>
          <span className="mx-1 hidden h-5 w-px bg-line sm:block" />
          {openRequest ? (
            <Link
              to={`/app/approvals?request=${openRequest.id}`}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-ink px-3 text-[12.5px] font-medium text-surface hover:bg-ink-3"
            >
              <CheckCircle2 className="size-3.5" />
              {openRequest.reviewers.some((r) => r.person === ME && r.decision === "pending")
                ? "Review now"
                : "View approval"}
            </Link>
          ) : (
            <AppButton size="sm" variant="primary" onClick={() => requestApproval([asset.id])}>
              <CheckCircle2 className="size-3.5" /> Request approval
            </AppButton>
          )}
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
        {/* Canvas */}
        <section
          className="relative flex min-h-[520px] min-w-0 flex-1 flex-col bg-sand/60"
          aria-label="Asset viewer"
        >
          {!isLatest && (
            <div className="absolute top-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-4 text-[12px] whitespace-nowrap text-surface shadow-float">
              <History className="size-3.5 text-white/60" /> Viewing v{version} of {asset.version}
              <button
                type="button"
                onClick={() => {
                  notify({
                    title: `v${version} restored as v${asset.version + 1}`,
                    body: "The previous latest stays in history.",
                    tone: "success",
                  });
                  setVersion(asset.version);
                }}
                className="cursor-pointer rounded-full bg-white/15 px-2.5 py-1 font-medium hover:bg-white/25"
              >
                Restore
              </button>
              <button
                type="button"
                onClick={() => setVersion(asset.version)}
                className="cursor-pointer rounded-full bg-surface px-2.5 py-1 font-medium text-ink"
              >
                Back to latest
              </button>
            </div>
          )}

          <div
            className={`min-h-0 flex-1 overflow-hidden px-4 pt-6 pb-16 md:px-10 md:pt-10 ${commenting && canPin ? "cursor-crosshair" : ""}`}
          >
            {compare ? (
              <div className="grid size-full grid-cols-2 gap-4 md:gap-6">
                {[asset.version - 1, asset.version].map((v) => (
                  <div key={v} className="flex min-h-0 flex-col">
                    <div className="mb-3 flex items-center justify-center gap-2 text-[12px]">
                      <span className="font-mono text-faint">v{v}</span>
                      <span className="truncate text-ink-3">{asset.versionNotes[v - 1]}</span>
                      {v === asset.version && <Tag tone="cobalt">Latest</Tag>}
                    </div>
                    <div className="min-h-0 flex-1">
                      <Fitted asset={asset} version={v} zoom={1} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <Fitted asset={asset} version={version} zoom={zoom}>
                {/* Click layer for placing a new pin */}
                {commenting && canPin && (
                  <button
                    type="button"
                    aria-label="Place comment"
                    className="absolute inset-0 cursor-crosshair"
                    onClick={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      setDraftPin({
                        x: ((e.clientX - r.left) / r.width) * 100,
                        y: ((e.clientY - r.top) / r.height) * 100,
                      });
                    }}
                  />
                )}
                {showPins &&
                  zoom === 1 &&
                  pins.map((p) => (
                    <span
                      key={p.id}
                      aria-label={`${people[p.by].name}: ${p.text}`}
                      className="group absolute z-[1] -translate-x-1/2 -translate-y-full hover:z-10"
                      style={{ left: `${p.pin!.x}%`, top: `${p.pin!.y}%` }}
                    >
                      <span className="flex size-7 items-center justify-center rounded-full rounded-bl-none bg-cobalt font-mono text-[11px] font-medium text-white shadow-float ring-2 ring-white">
                        {asset.comments.filter((x) => x.pin).indexOf(p) + 1}
                      </span>
                      <span
                        className={`pointer-events-none absolute hidden w-56 ${p.pin!.y < 35 ? "top-full mt-2" : "bottom-full mb-2"} ${p.pin!.x > 65 ? "right-0" : "left-0"} rounded-xl bg-surface p-3 text-left shadow-float ring-1 ring-line group-hover:block`}
                      >
                        <span className="flex items-center gap-2 text-[11.5px] font-medium">
                          <Avatar person={people[p.by]} size={18} /> {people[p.by].name}
                        </span>
                        <span className="mt-1.5 block text-[12px] leading-snug text-ink-2">
                          {p.text}
                        </span>
                      </span>
                    </span>
                  ))}
                {draftPin && (
                  <div
                    className="absolute z-20"
                    style={{ left: `${draftPin.x}%`, top: `${draftPin.y}%` }}
                  >
                    <span className="absolute -translate-x-1/2 -translate-y-full">
                      <span className="flex size-7 items-center justify-center rounded-full rounded-bl-none bg-clay text-white shadow-float ring-2 ring-white">
                        <Plus className="size-3.5" />
                      </span>
                    </span>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        submitPin();
                      }}
                      className={`absolute top-2 w-64 rounded-xl bg-surface p-2.5 shadow-float ring-1 ring-line ${draftPin.x > 60 ? "right-0" : "left-0"}`}
                    >
                      <textarea
                        autoFocus
                        rows={2}
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            submitPin();
                          }
                          if (e.key === "Escape") setDraftPin(null);
                        }}
                        placeholder="Leave feedback on this spot…"
                        aria-label="Comment text"
                        className="w-full resize-none bg-transparent text-[12.5px] placeholder:text-faint focus:outline-none"
                      />
                      <div className="flex justify-end gap-1.5">
                        <AppButton size="sm" variant="ghost" onClick={() => setDraftPin(null)}>
                          Cancel
                        </AppButton>
                        <AppButton
                          size="sm"
                          variant="primary"
                          type="submit"
                          disabled={!draft.trim()}
                        >
                          Post
                        </AppButton>
                      </div>
                    </form>
                  </div>
                )}
              </Fitted>
            )}
          </div>

          {/* Canvas controls */}
          <div className="pointer-events-none absolute right-4 bottom-[92px] left-4 flex items-end justify-between">
            <div className="pointer-events-auto flex items-center gap-1 rounded-xl bg-surface p-1 shadow-card ring-1 ring-line">
              <IconButton
                label="Zoom out"
                disabled={zoom <= 1 || compare}
                onClick={() => setZoom((z) => Math.max(1, z - 0.5))}
              >
                <Minus className="size-4" />
              </IconButton>
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="w-12 cursor-pointer text-center font-mono text-[11px] text-ink-3"
              >
                {zoom === 1 ? "Fit" : `${Math.round(zoom * 100)}%`}
              </button>
              <IconButton
                label="Zoom in"
                disabled={zoom >= 2.5 || compare}
                onClick={() => {
                  setZoom((z) => Math.min(2.5, z + 0.5));
                  setDraftPin(null);
                }}
              >
                <Plus className="size-4" />
              </IconButton>
            </div>
            <div className="pointer-events-auto flex items-center gap-1 rounded-xl bg-surface p-1 shadow-card ring-1 ring-line">
              <AppButton
                size="sm"
                variant={commenting ? "accent" : "ghost"}
                disabled={!canPin}
                onClick={() => {
                  setCommenting(!commenting);
                  setDraftPin(null);
                  setShowPins(true);
                }}
              >
                <MessageSquarePlus className="size-3.5" />{" "}
                {commenting ? "Click to place" : "Comment"}
              </AppButton>
              <button
                type="button"
                onClick={() => setShowPins(!showPins)}
                aria-pressed={showPins}
                className="h-8 cursor-pointer rounded-lg px-2.5 text-[12px] text-mute hover:text-ink"
              >
                {showPins ? "Hide pins" : `Show pins (${pins.length})`}
              </button>
            </div>
          </div>

          {/* Filmstrip */}
          <div className="flex h-[76px] shrink-0 items-center gap-2 overflow-x-auto border-t border-line bg-paper/70 px-4 backdrop-blur">
            <span className="mr-1 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
              Versions
            </span>
            {Array.from({ length: asset.version }, (_, i) => i + 1).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  setVersion(v);
                  setCompare(false);
                }}
                aria-label={`View version ${v}`}
                aria-current={v === version}
                className={`relative shrink-0 cursor-pointer overflow-hidden rounded-lg transition-all ${v === version && !compare ? "ring-2 ring-cobalt ring-offset-2 ring-offset-paper" : "opacity-70 ring-1 ring-ink/10 hover:opacity-100"}`}
              >
                <AssetVisual asset={asset} version={v} showPlay={false} className="h-12 w-12" />
                <span className="absolute right-0.5 bottom-0.5 rounded bg-ink/75 px-1 font-mono text-[9px] text-white">
                  v{v}
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => versionInput.current?.click()}
              title={`Upload v${asset.version + 1}`}
              className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-dashed border-line-strong text-faint hover:border-ink/40 hover:text-ink"
              aria-label="Upload new version"
            >
              <Upload className="size-4" />
            </button>
          </div>
        </section>

        {/* Inspector */}
        <aside className="flex w-full shrink-0 flex-col border-t border-line bg-surface lg:w-[360px] lg:border-t-0 lg:border-l">
          <Tabs
            className="px-4 pt-3"
            value={tab}
            onChange={setTab}
            tabs={[
              {
                value: "comments",
                label: "Comments",
                count: asset.comments.filter((c) => !c.resolved).length,
              },
              { value: "details", label: "Details" },
              { value: "activity", label: "Activity" },
            ]}
          />
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            {tab === "comments" && <CommentThread asset={asset} />}
            {tab === "details" && (
              <div className="space-y-5">
                <dl>
                  <MetaRow label="Type">
                    {kindLabel[asset.kind]} · {asset.ext}
                  </MetaRow>
                  <MetaRow label="Dimensions">
                    {asset.dims}
                    {asset.duration ? ` · ${asset.duration}` : ""}
                  </MetaRow>
                  <MetaRow label="Size">{formatSize(asset.sizeMb)}</MetaRow>
                  <MetaRow label="Owner">{people[asset.owner].name}</MetaRow>
                  <MetaRow label="Credit">{asset.credit}</MetaRow>
                  <MetaRow label="Collection">{col?.name ?? "—"}</MetaRow>
                </dl>
                <div
                  className={`rounded-xl p-3 ring-1 ${asset.rights === "expiring" ? "bg-amber-soft/50 ring-amber/30" : "ring-line"}`}
                >
                  <div className="flex items-center justify-between text-[12px] font-medium">
                    Usage rights{" "}
                    <Tag
                      tone={
                        asset.rights === "expiring"
                          ? "amber"
                          : asset.rights === "licensed"
                            ? "cobalt"
                            : "neutral"
                      }
                    >
                      {rightsLabel[asset.rights]}
                    </Tag>
                  </div>
                  <p className="mt-1.5 text-[12px] leading-snug text-mute">{asset.rightsNote}</p>
                </div>
                <div>
                  <div className="mb-2 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                    Palette
                  </div>
                  <Palette colours={asset.palette} />
                </div>
                <div>
                  <div className="mb-2 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                    Tags
                  </div>
                  <TagEditor asset={asset} />
                </div>
              </div>
            )}
            {tab === "activity" && (
              <ol className="relative space-y-5 before:absolute before:top-2 before:bottom-2 before:left-[13px] before:w-px before:bg-line">
                {activity.map((a, i) => (
                  <li key={i} className="relative flex gap-3">
                    <span className="relative z-[1]">
                      <Avatar person={people[a.who]} size={26} />
                    </span>
                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="text-[12.5px] text-ink-3">
                        <span className="font-medium text-ink">{people[a.who].name}</span> {a.what}
                      </div>
                      <div className="mt-0.5 truncate text-[12px] text-mute">{a.detail}</div>
                      <div className="mt-0.5 font-mono text-[10px] text-faint">{a.when}</div>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
