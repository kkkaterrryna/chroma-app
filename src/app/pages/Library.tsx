import { useEffect, useMemo, useRef, useState, type DragEvent } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import {
  ArrowDownWideNarrow,
  CheckCircle2,
  ChevronDown,
  Download,
  FolderInput,
  LayoutDashboard,
  LayoutGrid,
  List,
  MessageSquare,
  SearchX,
  Share2,
  SlidersHorizontal,
  Star,
  Upload,
  UploadCloud,
  X,
} from "lucide-react";
import {
  AvatarStack,
  FileBadge,
  StatusDot,
  StatusTag,
  type Status,
} from "@/components/ui/primitives";
import { people } from "@/data/media";
import AssetPanel from "../AssetPanel";
import AssetVisual from "../AssetVisual";
import { PageHeader } from "../AppLayout";
import {
  formatSize,
  kindLabel,
  rightsLabel,
  type Asset,
  type AssetKind,
  type Collection,
  type ColourFamily,
  type Rights,
} from "../data";
import { useStore } from "../store";
import {
  AppButton,
  Checkbox,
  EmptyState,
  IconButton,
  Menu,
  MenuAction,
  MenuItem,
  Segmented,
} from "../ui";

const statusOptions: { value: Status; label: string }[] = [
  { value: "approved", label: "Approved" },
  { value: "review", label: "In review" },
  { value: "changes", label: "Changes requested" },
  { value: "draft", label: "Draft" },
];
const kindOptions: AssetKind[] = ["image", "video", "document", "brand"];
const colourOptions: { value: ColourFamily; label: string; swatch: string }[] = [
  { value: "warm", label: "Warm", swatch: "#C9A27E" },
  { value: "neutral", label: "Neutral", swatch: "#B9B2A6" },
  { value: "green", label: "Green", swatch: "#6F8460" },
  { value: "blue", label: "Blue", swatch: "#5C7E8C" },
  { value: "dark", label: "Dark", swatch: "#2B2A27" },
];
const rightsOptions: Rights[] = ["owned", "licensed", "expiring"];
type Sort = "recent" | "name" | "size";
const sortLabel: Record<Sort, string> = {
  recent: "Recently updated",
  name: "Name A–Z",
  size: "Largest first",
};

function toggle<T>(list: T[], v: T) {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

function FilterButton({
  label,
  count,
  open,
  onClick,
}: {
  label: string;
  count: number;
  open: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={open}
      className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-[12.5px] font-medium whitespace-nowrap ring-1 transition-colors ${count ? "bg-ink text-surface ring-ink" : open ? "bg-surface text-ink ring-ink/30" : "bg-surface text-ink-3 ring-line hover:ring-line-strong"}`}
    >
      {label}
      {count > 0 && (
        <span className="rounded bg-white/20 px-1 font-mono text-[10.5px]">{count}</span>
      )}
      <ChevronDown
        className={`size-3.5 transition-transform ${open ? "rotate-180" : ""} ${count ? "text-white/70" : "text-faint"}`}
      />
    </button>
  );
}

function matches(a: Asset, q: string, collections: Collection[]) {
  if (!q) return true;
  const col = collections.find((c) => c.id === a.collection);
  const hay = [
    a.name,
    a.ext,
    a.credit,
    people[a.owner].name,
    col?.name ?? "",
    col?.client ?? "",
    a.colour,
    kindLabel[a.kind],
    ...a.tags,
  ]
    .join(" ")
    .toLowerCase();
  return q
    .toLowerCase()
    .split(/[\s,]+/)
    .filter(Boolean)
    .every((term) => hay.includes(term));
}

export default function Library() {
  const {
    assets,
    collections,
    toggleFavourite,
    requestApproval,
    notify,
    moveAssets,
    uploadFiles,
    copyLink,
  } = useStore();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const q = params.get("q") ?? "";
  const collectionId = params.get("collection");
  const typeParam = params.get("type") as AssetKind | null;
  const statusParam = params.get("status") as Status | null;
  const rightsParam = params.get("rights") as Rights | null;
  const favParam = params.get("fav") === "1";

  const [kinds, setKinds] = useState<AssetKind[]>(typeParam ? [typeParam] : []);
  const [statuses, setStatuses] = useState<Status[]>(statusParam ? [statusParam] : []);
  const [colours, setColours] = useState<ColourFamily[]>([]);
  const [rights, setRights] = useState<Rights[]>(rightsParam ? [rightsParam] : []);
  const [favOnly, setFavOnly] = useState(favParam);
  const [sort, setSort] = useState<Sort>("recent");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  // Brand Assets in the sidebar is a preset of the Type filter.
  useEffect(() => setKinds(typeParam ? [typeParam] : []), [typeParam]);
  // Smart collections link here with a preset filter in the URL.
  useEffect(() => setStatuses(statusParam ? [statusParam] : []), [statusParam]);
  useEffect(() => setRights(rightsParam ? [rightsParam] : []), [rightsParam]);
  useEffect(() => setFavOnly(favParam), [favParam]);
  useEffect(() => setSelected([]), [collectionId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || (e.target as HTMLElement).closest("input, textarea, [role=menu]"))
        return;
      if (selected.length) setSelected([]);
      else setActiveId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected.length]);

  const collection = collections.find((c) => c.id === collectionId);
  const scope = assets.filter((a) => !collection || a.collection === collection.id);
  const uploadTarget = collection?.id ?? collections[0]?.id ?? "aurelia";

  const results = useMemo(() => {
    const list = scope.filter(
      (a) =>
        matches(a, q, collections) &&
        (!kinds.length || kinds.includes(a.kind)) &&
        (!statuses.length || statuses.includes(a.status)) &&
        (!colours.length || colours.includes(a.colour)) &&
        (!rights.length || rights.includes(a.rights)) &&
        (!favOnly || a.favourite),
    );
    return [...list].sort((a, b) =>
      sort === "name"
        ? a.name.localeCompare(b.name)
        : sort === "size"
          ? b.sizeMb - a.sizeMb
          : b.updatedAt - a.updatedAt,
    );
  }, [scope, q, kinds, statuses, colours, rights, favOnly, sort, collections]);

  const active = activeId ? assets.find((a) => a.id === activeId) : undefined;
  const chips = [
    ...(q
      ? [
          {
            key: "q",
            label: `“${q}”`,
            clear: () => {
              const next = new URLSearchParams(params);
              next.delete("q");
              setParams(next, { replace: true });
            },
          },
        ]
      : []),
    ...kinds.map((k) => ({
      key: `k-${k}`,
      label: kindLabel[k],
      clear: () => setKinds(toggle(kinds, k)),
    })),
    ...statuses.map((s) => ({
      key: `s-${s}`,
      label: statusOptions.find((o) => o.value === s)!.label,
      clear: () => setStatuses(toggle(statuses, s)),
    })),
    ...colours.map((c) => ({
      key: `c-${c}`,
      label: `Colour: ${c}`,
      clear: () => setColours(toggle(colours, c)),
    })),
    ...rights.map((r) => ({
      key: `r-${r}`,
      label: rightsLabel[r],
      clear: () => setRights(toggle(rights, r)),
    })),
    ...(favOnly ? [{ key: "fav", label: "Favourites", clear: () => setFavOnly(false) }] : []),
  ];
  const clearAll = () => {
    setKinds([]);
    setStatuses([]);
    setColours([]);
    setRights([]);
    setFavOnly(false);
    const next = new URLSearchParams(params);
    ["q", "type", "status", "rights", "fav"].forEach((k) => next.delete(k));
    setParams(next);
  };

  const title = collection
    ? collection.name
    : typeParam === "brand"
      ? "Brand assets"
      : favParam
        ? "Favourites"
        : statusParam === "review"
          ? "In review"
          : rightsParam === "expiring"
            ? "Expiring rights"
            : "All assets";
  const contributors = [...new Set(scope.map((a) => a.owner))].map((k) => people[k]);
  const allSelected = results.length > 0 && results.every((a) => selected.includes(a.id));

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const files = Array.from(e.dataTransfer.files ?? []);
    if (files.length) uploadFiles(files, uploadTarget);
  };

  return (
    <div className="flex h-full">
      <div
        className="relative flex min-w-0 flex-1 flex-col"
        onDragOver={(e) => {
          if (e.dataTransfer.types.includes("Files")) {
            e.preventDefault();
            setDragging(true);
          }
        }}
        onDragLeave={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false);
        }}
        onDrop={onDrop}
      >
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            const files = Array.from(e.target.files ?? []);
            if (files.length) uploadFiles(files, uploadTarget);
            e.target.value = "";
          }}
        />
        {dragging && (
          <div className="pointer-events-none absolute inset-3 z-[var(--z-overlay)] flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-cobalt bg-cobalt-mist/90 text-cobalt-deep">
            <UploadCloud className="size-8" strokeWidth={1.5} />
            <div className="mt-3 text-[15px] font-medium">Drop to upload</div>
            <div className="mt-1 text-[12.5px] text-cobalt-deep/70">
              Images are added to {collections.find((c) => c.id === uploadTarget)?.name}
            </div>
          </div>
        )}
        <PageHeader
          eyebrow={
            <span className="flex items-center gap-1.5">
              <Link to="/app/library" className="hover:text-ink">
                Libraries
              </Link>
              {collection && (
                <>
                  <span>/</span>
                  <span>{collection.client}</span>
                </>
              )}
            </span>
          }
          title={title}
          meta={
            <>
              <span>{scope.length} assets</span>
              <span className="text-line-strong">·</span>
              <span className="flex items-center gap-2">
                <AvatarStack people={contributors} size={20} />
                {contributors.length} contributors
              </span>
              <span className="hidden text-line-strong sm:inline">·</span>
              <span className="hidden sm:inline">Updated 40 min ago</span>
            </>
          }
          actions={
            <>
              {collection && (
                <AppButton onClick={() => navigate(`/app/collections/${collection.id}`)}>
                  <LayoutDashboard className="size-3.5" /> Board
                </AppButton>
              )}
              <AppButton
                onClick={() =>
                  copyLink(
                    `/app/library${params.toString() ? `?${params.toString()}` : ""}`,
                    `Link to “${title}” copied`,
                  )
                }
              >
                <Share2 className="size-3.5" /> Share
              </AppButton>
              <AppButton variant="accent" onClick={() => fileInput.current?.click()}>
                <Upload className="size-3.5" /> Upload
              </AppButton>
            </>
          }
        >
          {/* Toolbar */}
          <div className="-mx-4 flex items-center gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none] md:-mx-6 md:px-6 [&::-webkit-scrollbar]:hidden">
            <SlidersHorizontal className="mr-0.5 size-4 shrink-0 text-faint" strokeWidth={1.75} />
            <Menu
              trigger={({ open, toggle: t }) => (
                <FilterButton label="Type" count={kinds.length} open={open} onClick={t} />
              )}
            >
              {() =>
                kindOptions.map((k) => (
                  <MenuItem
                    key={k}
                    selected={kinds.includes(k)}
                    onClick={() => setKinds(toggle(kinds, k))}
                    hint={scope.filter((a) => a.kind === k).length}
                  >
                    {kindLabel[k]}
                  </MenuItem>
                ))
              }
            </Menu>
            <Menu
              trigger={({ open, toggle: t }) => (
                <FilterButton label="Status" count={statuses.length} open={open} onClick={t} />
              )}
            >
              {() =>
                statusOptions.map((s) => (
                  <MenuItem
                    key={s.value}
                    selected={statuses.includes(s.value)}
                    onClick={() => setStatuses(toggle(statuses, s.value))}
                    hint={scope.filter((a) => a.status === s.value).length}
                  >
                    <StatusDot status={s.value} /> {s.label}
                  </MenuItem>
                ))
              }
            </Menu>
            <Menu
              width={240}
              trigger={({ open, toggle: t }) => (
                <FilterButton label="Colour" count={colours.length} open={open} onClick={t} />
              )}
            >
              {() => (
                <div className="p-1.5">
                  <div className="mb-2 px-1 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                    Dominant colour
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {colourOptions.map((c) => {
                      const on = colours.includes(c.value);
                      return (
                        <button
                          key={c.value}
                          type="button"
                          title={c.label}
                          aria-pressed={on}
                          aria-label={c.label}
                          onClick={() => setColours(toggle(colours, c.value))}
                          className={`aspect-square cursor-pointer rounded-lg transition-transform hover:scale-105 ${on ? "ring-2 ring-cobalt ring-offset-2 ring-offset-surface" : "ring-1 ring-ink/10"}`}
                          style={{ background: c.swatch }}
                        />
                      );
                    })}
                  </div>
                </div>
              )}
            </Menu>
            <Menu
              trigger={({ open, toggle: t }) => (
                <FilterButton label="Rights" count={rights.length} open={open} onClick={t} />
              )}
            >
              {() =>
                rightsOptions.map((r) => (
                  <MenuItem
                    key={r}
                    selected={rights.includes(r)}
                    onClick={() => setRights(toggle(rights, r))}
                    hint={scope.filter((a) => a.rights === r).length}
                  >
                    {rightsLabel[r]}
                  </MenuItem>
                ))
              }
            </Menu>
            <button
              type="button"
              aria-pressed={favOnly}
              onClick={() => setFavOnly(!favOnly)}
              className={`inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-[12.5px] font-medium ring-1 transition-colors ${favOnly ? "bg-amber-soft text-amber ring-amber/40" : "bg-surface text-ink-3 ring-line hover:ring-line-strong"}`}
            >
              <Star className={`size-3.5 ${favOnly ? "fill-amber" : ""}`} /> Favourites
            </button>

            <span className="ml-auto pl-3 font-mono text-[11px] whitespace-nowrap text-faint">
              {results.length} results
            </span>
            <Menu
              align="right"
              width={200}
              trigger={({ toggle: t, open }) => (
                <AppButton size="sm" variant="ghost" onClick={t} aria-expanded={open}>
                  <ArrowDownWideNarrow className="size-3.5" />
                  <span className="hidden md:inline">{sortLabel[sort]}</span>
                </AppButton>
              )}
            >
              {(close) =>
                (Object.keys(sortLabel) as Sort[]).map((s) => (
                  <MenuItem
                    key={s}
                    selected={sort === s}
                    onClick={() => {
                      setSort(s);
                      close();
                    }}
                  >
                    {sortLabel[s]}
                  </MenuItem>
                ))
              }
            </Menu>
            <Segmented
              label="View"
              size="sm"
              value={view}
              onChange={setView}
              options={[
                { value: "grid", label: <LayoutGrid className="size-3.5" />, title: "Grid" },
                { value: "list", label: <List className="size-3.5" />, title: "List" },
              ]}
            />
          </div>

          {chips.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pb-3">
              {chips.map((c) => (
                <span
                  key={c.key}
                  className="inline-flex h-7 items-center gap-1 rounded-full bg-cobalt-soft pr-1 pl-3 text-[12px] font-medium text-cobalt-deep"
                >
                  {c.label}
                  <button
                    type="button"
                    onClick={c.clear}
                    aria-label={`Remove ${c.label}`}
                    className="flex size-5 cursor-pointer items-center justify-center rounded-full hover:bg-cobalt/15"
                  >
                    <X className="size-3" />
                  </button>
                </span>
              ))}
              <button
                type="button"
                onClick={clearAll}
                className="ml-1 cursor-pointer text-[12px] text-mute underline-offset-2 hover:text-ink hover:underline"
              >
                Clear all
              </button>
            </div>
          )}
        </PageHeader>

        <div className="relative min-h-0 flex-1 overflow-y-auto">
          {results.length === 0 ? (
            scope.length === 0 ? (
              <EmptyState
                icon={<UploadCloud className="size-5" strokeWidth={1.75} />}
                title="This collection is empty"
                body="Drag images here, upload from your computer, or move assets in from another collection."
                action={
                  <AppButton variant="accent" onClick={() => fileInput.current?.click()}>
                    <Upload className="size-3.5" /> Upload images
                  </AppButton>
                }
              />
            ) : (
              <EmptyState
                icon={<SearchX className="size-5" strokeWidth={1.75} />}
                title="No assets match"
                body="Try removing a filter or searching by tag, colour, photographer or client."
                action={<AppButton onClick={clearAll}>Clear filters</AppButton>}
              />
            )
          ) : view === "grid" ? (
            <div className="columns-2 gap-3 p-4 sm:columns-[200px] md:gap-4 md:p-6">
              {results.map((a) => (
                <AssetCard
                  key={a.id}
                  asset={a}
                  active={activeId === a.id}
                  selected={selected.includes(a.id)}
                  selecting={selected.length > 0}
                  onSelect={() => setSelected(toggle(selected, a.id))}
                  onOpen={() => setActiveId(a.id)}
                  onOpenFull={() => navigate(`/app/library/${a.id}`)}
                  onFavourite={() => toggleFavourite(a.id)}
                />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto p-4 md:p-6">
              <table className="w-full min-w-[760px] text-left text-[12.5px]">
                <thead>
                  <tr className="border-b border-line font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                    <th className="w-10 py-2.5 pl-2">
                      <Checkbox
                        checked={allSelected}
                        onChange={() => setSelected(allSelected ? [] : results.map((a) => a.id))}
                        label="Select all"
                      />
                    </th>
                    <th className="py-2.5 font-normal">Name</th>
                    <th className="py-2.5 font-normal">Status</th>
                    <th className="py-2.5 font-normal">Type</th>
                    <th className="py-2.5 font-normal">Rights</th>
                    <th className="py-2.5 font-normal">Owner</th>
                    <th className="py-2.5 text-right font-normal">Size</th>
                    <th className="py-2.5 pr-2 text-right font-normal">Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((a) => (
                    <tr
                      key={a.id}
                      onClick={() => setActiveId(a.id)}
                      onDoubleClick={() => navigate(`/app/library/${a.id}`)}
                      className={`cursor-pointer border-b border-line transition-colors ${activeId === a.id ? "bg-cobalt-mist" : "hover:bg-surface"}`}
                    >
                      <td className="py-2 pl-2">
                        <Checkbox
                          checked={selected.includes(a.id)}
                          onChange={() => setSelected(toggle(selected, a.id))}
                          label={`Select ${a.name}`}
                        />
                      </td>
                      <td className="py-2">
                        <div className="flex items-center gap-3">
                          <AssetVisual
                            asset={a}
                            showPlay={false}
                            className="size-9 shrink-0 rounded-md ring-1 ring-ink/5"
                          />
                          <div className="min-w-0">
                            <div className="max-w-[260px] truncate font-medium text-ink">
                              {a.name}
                            </div>
                            <div className="font-mono text-[10.5px] text-faint">
                              {a.ext} · v{a.version}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-2">
                        <StatusTag status={a.status} />
                      </td>
                      <td className="py-2 text-ink-3">{kindLabel[a.kind]}</td>
                      <td className="py-2 text-ink-3">{rightsLabel[a.rights]}</td>
                      <td className="py-2 text-ink-3">{people[a.owner].name}</td>
                      <td className="py-2 text-right font-mono text-[11.5px] text-ink-3">
                        {formatSize(a.sizeMb)}
                      </td>
                      <td className="py-2 pr-2 text-right text-ink-3">{a.updated}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Bulk actions */}
          {selected.length > 0 && (
            <div className="sticky bottom-4 z-[var(--z-sticky)] flex justify-center px-4">
              <div className="rise flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl bg-ink p-1.5 pl-4 text-surface shadow-float [animation-duration:300ms] [scrollbar-width:none]">
                <span className="mr-2 text-[12.5px] font-medium whitespace-nowrap">
                  {selected.length} selected
                </span>
                <Menu
                  width={260}
                  placement="top"
                  trigger={({ toggle: t }) => (
                    <button
                      type="button"
                      onClick={t}
                      className="flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-[12.5px] whitespace-nowrap text-white/85 hover:bg-white/10 hover:text-white"
                    >
                      <FolderInput className="size-3.5" /> Move
                    </button>
                  )}
                >
                  {(close) => (
                    <div>
                      <div className="px-2.5 pt-1 pb-2 font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                        Move to collection
                      </div>
                      {collections.map((c) => (
                        <MenuAction
                          key={c.id}
                          icon={
                            <i
                              className="size-2.5 rounded-[3px]"
                              style={{ background: c.colour }}
                            />
                          }
                          onClick={() => {
                            moveAssets(selected, c.id);
                            setSelected([]);
                            close();
                          }}
                        >
                          {c.name}
                        </MenuAction>
                      ))}
                    </div>
                  )}
                </Menu>
                {[
                  {
                    icon: Download,
                    label: "Download",
                    run: () =>
                      notify({
                        title: `Preparing ${selected.length} files`,
                        body: "We'll zip the originals and email you a secure link.",
                      }),
                  },
                  {
                    icon: Share2,
                    label: "Share",
                    run: () =>
                      copyLink(
                        selected.length === 1
                          ? `/app/library/${selected[0]}`
                          : `/app/library${collection ? `?collection=${collection.id}` : ""}`,
                        `Share link for ${selected.length} ${selected.length === 1 ? "asset" : "assets"} copied`,
                      ),
                  },
                  {
                    icon: CheckCircle2,
                    label: "Request approval",
                    run: () => {
                      requestApproval(selected);
                      setSelected([]);
                    },
                  },
                ].map((b) => (
                  <button
                    key={b.label}
                    type="button"
                    onClick={b.run}
                    className="flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 text-[12.5px] whitespace-nowrap text-white/85 hover:bg-white/10 hover:text-white"
                  >
                    <b.icon className="size-3.5" /> {b.label}
                  </button>
                ))}
                <IconButton
                  label="Clear selection"
                  className="text-white/70 hover:bg-white/10 hover:text-white"
                  onClick={() => setSelected([])}
                >
                  <X className="size-4" />
                </IconButton>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Inspector: docked on wide screens, a sheet on smaller ones */}
      {active && (
        <>
          <button
            type="button"
            aria-label="Close details"
            onClick={() => setActiveId(null)}
            className="fixed inset-0 z-[var(--z-overlay)] cursor-default bg-ink/20 xl:hidden"
          />
          <aside className="fixed inset-y-0 right-0 z-[var(--z-sheet)] w-[min(380px,100vw)] border-l border-line shadow-float xl:static xl:z-auto xl:w-[340px] xl:shadow-none 2xl:w-[360px]">
            <AssetPanel key={active.id} asset={active} onClose={() => setActiveId(null)} />
          </aside>
        </>
      )}
    </div>
  );
}

function AssetCard({
  asset,
  active,
  selected,
  selecting,
  onSelect,
  onOpen,
  onOpenFull,
  onFavourite,
}: {
  asset: Asset;
  active: boolean;
  selected: boolean;
  selecting: boolean;
  onSelect: () => void;
  onOpen: () => void;
  onOpenFull: () => void;
  onFavourite: () => void;
}) {
  return (
    <div className="group mb-3 break-inside-avoid md:mb-4">
      <div
        role="button"
        tabIndex={0}
        aria-label={`${asset.name}, ${asset.status}`}
        onClick={() => (selecting ? onSelect() : onOpen())}
        onDoubleClick={onOpenFull}
        onKeyDown={(e) => {
          if (e.key === "Enter") onOpenFull();
          if (e.key === " ") {
            e.preventDefault();
            onOpen();
          }
        }}
        className={`relative cursor-pointer overflow-hidden rounded-xl bg-slate transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt ${active || selected ? "ring-2 ring-cobalt" : "ring-1 ring-ink/[0.06] hover:shadow-card"}`}
        style={{ aspectRatio: asset.aspect }}
      >
        <AssetVisual
          asset={asset}
          className="size-full transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/25 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
        <span
          className={`absolute top-2 left-2 transition-opacity ${selected || selecting ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"}`}
        >
          <Checkbox checked={selected} onChange={onSelect} label={`Select ${asset.name}`} />
        </span>
        <button
          type="button"
          aria-label={asset.favourite ? "Remove from favourites" : "Add to favourites"}
          onClick={(e) => {
            e.stopPropagation();
            onFavourite();
          }}
          className={`absolute top-1.5 right-1.5 flex size-7 cursor-pointer items-center justify-center rounded-lg transition-opacity hover:bg-white/30 ${asset.favourite ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}
        >
          <Star
            className={`size-4 drop-shadow ${asset.favourite ? "fill-amber text-amber" : "text-white"}`}
            strokeWidth={2}
          />
        </button>
        <FileBadge type={asset.ext} className="absolute bottom-2 left-2" />
        {asset.duration && (
          <span className="absolute right-2 bottom-2 rounded-[4px] bg-ink/75 px-1.5 py-0.5 font-mono text-[9.5px] text-white">
            {asset.duration}
          </span>
        )}
        {asset.uploaded && (
          <span className="absolute right-2 bottom-2 rounded-[4px] bg-cobalt px-1.5 py-0.5 font-mono text-[9.5px] text-white">
            NEW
          </span>
        )}
      </div>
      <div className="mt-2 flex items-center gap-1.5 px-0.5">
        <StatusDot status={asset.status} className="shrink-0" />
        <span className="min-w-0 flex-1 truncate text-[12px] text-ink-2" title={asset.name}>
          {asset.name}
        </span>
        {asset.comments.length > 0 && (
          <span className="flex items-center gap-0.5 font-mono text-[10.5px] text-faint">
            <MessageSquare className="size-3" /> {asset.comments.length}
          </span>
        )}
        <span className="font-mono text-[10.5px] text-faint">v{asset.version}</span>
      </div>
    </div>
  );
}
