import { useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Download, Plus, Share2, Star, X } from "lucide-react";
import { Avatar, StatusTag, Tag } from "@/components/ui/primitives";
import { people } from "@/data/media";
import AssetVisual from "./AssetVisual";
import { formatSize, kindLabel, rightsLabel, type Asset } from "./data";
import { useStore } from "./store";
import { AppButton, IconButton, MetaRow, Tabs } from "./ui";

export function TagEditor({ asset }: { asset: Asset }) {
  const { addTag, removeTag } = useStore();
  const [draft, setDraft] = useState("");
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {asset.tags.map((t) => (
        <span
          key={t}
          className="group inline-flex h-[24px] items-center gap-1 rounded-md bg-surface pr-1 pl-2 text-[11.5px] text-ink-3 ring-1 ring-line"
        >
          #{t}
          <button
            type="button"
            aria-label={`Remove tag ${t}`}
            onClick={() => removeTag(asset.id, t)}
            className="flex size-4 cursor-pointer items-center justify-center rounded text-faint hover:bg-ink/[0.06] hover:text-ink"
          >
            <X className="size-3" />
          </button>
        </span>
      ))}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          addTag(asset.id, draft);
          setDraft("");
        }}
        className="inline-flex h-[24px] items-center gap-1 rounded-md border border-dashed border-line-strong px-1.5 text-[11.5px] focus-within:border-ink/40"
      >
        <Plus className="size-3 text-faint" />
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Add tag"
          aria-label="Add tag"
          className="w-16 bg-transparent placeholder:text-faint focus:outline-none"
        />
      </form>
    </div>
  );
}

export function Palette({ colours }: { colours: string[] }) {
  const { notify } = useStore();
  return (
    <div className="flex h-9 overflow-hidden rounded-lg ring-1 ring-ink/5">
      {colours.map((c) => (
        <button
          key={c}
          type="button"
          title={`Copy ${c}`}
          onClick={() => {
            try {
              void navigator.clipboard?.writeText(c);
            } catch {
              /* ignore */
            }
            notify({ title: `${c} copied`, tone: "success" });
          }}
          className="group relative flex-1 cursor-pointer"
          style={{ background: c }}
        >
          <span className="absolute inset-x-0 bottom-0.5 hidden text-center font-mono text-[9px] text-white mix-blend-difference group-hover:block">
            {c}
          </span>
        </button>
      ))}
    </div>
  );
}

export function CommentThread({ asset, compact = false }: { asset: Asset; compact?: boolean }) {
  const { addComment, toggleResolved } = useStore();
  const [draft, setDraft] = useState("");
  return (
    <div>
      {asset.comments.length === 0 && (
        <p className="py-6 text-center text-[12.5px] text-mute">
          No comments yet. Start the conversation.
        </p>
      )}
      <ul className="space-y-4">
        {asset.comments.map((cm) => (
          <li key={cm.id} className={`flex gap-2.5 ${cm.resolved ? "opacity-55" : ""}`}>
            <Avatar person={people[cm.by]} size={26} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[12px]">
                <span className="font-medium text-ink">{people[cm.by].name}</span>
                <span className="font-mono text-[10px] text-faint">
                  v{cm.version} · {cm.when}
                </span>
                {cm.pin && (
                  <span className="ml-auto flex size-4 items-center justify-center rounded-full bg-cobalt font-mono text-[9px] text-white">
                    {asset.comments.filter((x) => x.pin).indexOf(cm) + 1}
                  </span>
                )}
              </div>
              <p
                className={`mt-1 text-[12.5px] leading-[1.5] text-ink-2 ${cm.resolved ? "line-through" : ""}`}
              >
                {cm.text}
              </p>
              {!compact && (
                <button
                  type="button"
                  onClick={() => toggleResolved(asset.id, cm.id)}
                  className="mt-1 cursor-pointer text-[11.5px] text-mute hover:text-ink"
                >
                  {cm.resolved ? "Reopen" : "Resolve"}
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
      <form
        className="mt-4 rounded-xl bg-surface p-2 ring-1 ring-line focus-within:ring-ink/30"
        onSubmit={(e) => {
          e.preventDefault();
          addComment(asset.id, draft);
          setDraft("");
        }}
      >
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
              e.preventDefault();
              addComment(asset.id, draft);
              setDraft("");
            }
          }}
          rows={2}
          placeholder={`Comment on v${asset.version}…`}
          aria-label="Write a comment"
          className="w-full resize-none bg-transparent px-1.5 py-1 text-[12.5px] placeholder:text-faint focus:outline-none"
        />
        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-[10px] text-faint">⌘ ↵ to send</span>
          <AppButton type="submit" size="sm" variant="primary" disabled={!draft.trim()}>
            Comment
          </AppButton>
        </div>
      </form>
    </div>
  );
}

export function VersionList({
  asset,
  current,
  onPick,
}: {
  asset: Asset;
  current?: number;
  onPick?: (v: number) => void;
}) {
  const versions = Array.from({ length: asset.version }, (_, i) => asset.version - i);
  return (
    <ol className="space-y-1.5">
      {versions.map((v) => {
        const on = (current ?? asset.version) === v;
        const Comp = onPick ? "button" : "div";
        return (
          <li key={v}>
            <Comp
              {...(onPick ? { type: "button" as const, onClick: () => onPick(v) } : {})}
              className={`flex w-full items-center gap-3 rounded-xl p-2 text-left ring-1 transition-colors ${on ? "bg-surface ring-cobalt/40" : "ring-line"} ${onPick ? "cursor-pointer hover:bg-surface" : ""}`}
            >
              <AssetVisual
                asset={asset}
                version={v}
                showPlay={false}
                className="size-10 shrink-0 rounded-lg"
              />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-[12.5px] font-medium">
                  <span className="font-mono text-[11px] text-faint">v{v}</span>
                  {asset.versionNotes[v - 1] ?? "Revision"}
                </div>
                <div className="text-[11.5px] text-mute">
                  {v === asset.version
                    ? `Current · ${asset.updated}`
                    : `${asset.version - v + 1} revisions ago`}
                </div>
              </div>
              {v === asset.version && <Tag tone="cobalt">Latest</Tag>}
            </Comp>
          </li>
        );
      })}
    </ol>
  );
}

/** Right-hand inspector shown when an asset is selected in the library. */
export default function AssetPanel({ asset, onClose }: { asset: Asset; onClose: () => void }) {
  const { toggleFavourite, getCollection, download, copyLink } = useStore();
  const [tab, setTab] = useState<"details" | "comments" | "versions">("details");
  const col = getCollection(asset.collection);

  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="flex h-12 shrink-0 items-center gap-2 border-b border-line px-4">
        <span className="text-[12.5px] font-semibold">File details</span>
        <span className="ml-auto" />
        <IconButton
          label={asset.favourite ? "Remove from favourites" : "Add to favourites"}
          onClick={() => toggleFavourite(asset.id)}
        >
          <Star
            className={`size-4 ${asset.favourite ? "fill-amber text-amber" : ""}`}
            strokeWidth={1.75}
          />
        </IconButton>
        <IconButton label="Close details" onClick={onClose}>
          <X className="size-4" />
        </IconButton>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="p-4">
          <Link
            to={`/app/library/${asset.id}`}
            className="group relative block overflow-hidden rounded-xl bg-slate ring-1 ring-ink/5"
          >
            <AssetVisual asset={asset} className="aspect-[4/3] w-full" />
            <span className="absolute right-2 bottom-2 flex items-center gap-1 rounded-md bg-ink/75 px-2 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
              Open viewer <ArrowUpRight className="size-3" />
            </span>
          </Link>
          <div className="mt-3 flex items-start gap-2">
            <div className="min-w-0 flex-1">
              <div
                className="truncate text-[14px] font-semibold"
                title={`${asset.name}.${asset.ext.toLowerCase()}`}
              >
                {asset.name}
                <span className="font-normal text-faint">.{asset.ext.toLowerCase()}</span>
              </div>
              <div className="mt-0.5 text-[11.5px] text-mute">
                v{asset.version} · {people[asset.owner].name} · {asset.updated}
              </div>
            </div>
            <StatusTag status={asset.status} />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5">
            <Link
              to={`/app/library/${asset.id}`}
              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-lg bg-ink text-[12.5px] font-medium text-surface hover:bg-ink-3"
            >
              Open
            </Link>
            <AppButton size="sm" onClick={() => download(asset)}>
              <Download className="size-3.5" /> Get
            </AppButton>
            <AppButton size="sm" onClick={() => copyLink(`/app/library/${asset.id}`)}>
              <Share2 className="size-3.5" /> Share
            </AppButton>
          </div>
        </div>

        <Tabs
          className="px-4"
          value={tab}
          onChange={setTab}
          tabs={[
            { value: "details", label: "Details" },
            { value: "comments", label: "Comments", count: asset.comments.length },
            { value: "versions", label: "Versions", count: asset.version },
          ]}
        />

        <div className="p-4">
          {tab === "details" && (
            <div className="space-y-5">
              <dl>
                <MetaRow label="Type">
                  {kindLabel[asset.kind]} · {asset.ext}
                </MetaRow>
                <MetaRow label={asset.duration ? "Format" : "Dimensions"}>
                  {asset.dims}
                  {asset.duration ? ` · ${asset.duration}` : ""}
                </MetaRow>
                <MetaRow label="Size">{formatSize(asset.sizeMb)}</MetaRow>
                <MetaRow label="Credit">{asset.credit}</MetaRow>
                {col && (
                  <MetaRow label="Collection">
                    <Link
                      to={`/app/library?collection=${col.id}`}
                      className="inline-flex items-center gap-1.5 hover:underline"
                    >
                      <i className="size-2 rounded-[3px]" style={{ background: col.colour }} />
                      {col.name}
                    </Link>
                  </MetaRow>
                )}
              </dl>
              <div
                className={`rounded-xl p-3 ring-1 ${asset.rights === "expiring" ? "bg-amber-soft/50 ring-amber/30" : "ring-line"}`}
              >
                <div className="flex items-center justify-between text-[12px] font-medium">
                  Usage rights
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
          {tab === "comments" && <CommentThread asset={asset} compact />}
          {tab === "versions" && <VersionList asset={asset} />}
        </div>
      </div>
    </div>
  );
}
