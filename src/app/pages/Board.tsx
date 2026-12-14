import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Link, useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  ImagePlus,
  LayoutGrid,
  LayoutDashboard,
  Minus,
  MousePointer2,
  Palette as PaletteIcon,
  Plus,
  Share2,
  StickyNote,
  Trash2,
  Wand2,
  SearchX,
} from "lucide-react";
import { AvatarStack } from "@/components/ui/primitives";
import { people } from "@/data/media";
import AssetVisual from "../AssetVisual";
import { noteTones, type Asset, type BoardItem } from "../data";
import { useStore } from "../store";
import { AppButton, EmptyState, IconButton, Menu, MenuAction, Segmented } from "../ui";

const tones = Object.keys(noteTones) as NonNullable<BoardItem["tone"]>[];
const CAPTION = 30;

/** Lays assets out in tidy columns, keeping notes where they are. */
function autoLayout(assets: Asset[], keep: BoardItem[] = []): BoardItem[] {
  const cols = 4;
  const w = 220;
  const gap = 28;
  const heights = Array(cols).fill(48);
  const placed = assets.map((a, i) => {
    const c = heights.indexOf(Math.min(...heights));
    const item: BoardItem = {
      id: keep.find((k) => k.assetId === a.id)?.id ?? `a-${a.id}-${i}`,
      kind: "asset",
      assetId: a.id,
      x: 48 + c * (w + gap),
      y: heights[c],
      w,
    };
    heights[c] += w / a.aspect + CAPTION + gap;
    return item;
  });
  const notes = keep
    .filter((k) => k.kind === "note")
    .map((n, i) => ({ ...n, x: 48 + cols * (w + gap), y: 48 + i * 150 }));
  return [...placed, ...notes];
}

export default function Board() {
  const { collectionId = "" } = useParams();
  const navigate = useNavigate();
  const { getCollection, assets, boards, setBoard, copyLink, notify } = useStore();
  const col = getCollection(collectionId);
  const colAssets = useMemo(
    () => assets.filter((a) => a.collection === collectionId),
    [assets, collectionId],
  );

  const [items, setItems] = useState<BoardItem[]>(
    () => boards[collectionId] ?? autoLayout(colAssets),
  );
  const [selected, setSelected] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [zoom, setZoom] = useState(() =>
    typeof window !== "undefined" && window.innerWidth < 768 ? 0.6 : 1,
  );
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: string; sx: number; sy: number; ox: number; oy: number } | null>(
    null,
  );

  // Switching boards: load that collection's layout.
  useEffect(() => {
    setItems(boards[collectionId] ?? autoLayout(colAssets));
    setSelected(null);
    setEditing(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collectionId]);

  const commit = (next: BoardItem[]) => {
    setItems(next);
    setBoard(collectionId, next);
  };

  const remove = (id: string) => {
    commit(items.filter((i) => i.id !== id));
    setSelected(null);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (editing || (e.target as HTMLElement).closest("input, textarea")) return;
      if ((e.key === "Delete" || e.key === "Backspace") && selected) {
        e.preventDefault();
        remove(selected);
      }
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!col) {
    return (
      <EmptyState
        icon={<SearchX className="size-5" />}
        title="Board not found"
        body="This collection may have been removed."
        action={
          <Link to="/app/collections" className="text-[13px] font-medium underline">
            Back to collections
          </Link>
        }
      />
    );
  }

  const byId = (id?: string) => assets.find((a) => a.id === id);
  const onBoard = new Set(items.filter((i) => i.assetId).map((i) => i.assetId));
  const missing = colAssets.filter((a) => !onBoard.has(a.id));
  const boardAssets = items.map((i) => byId(i.assetId)).filter(Boolean) as Asset[];
  const palette = [...new Set(boardAssets.flatMap((a) => a.palette.slice(0, 3)))].slice(0, 10);
  const owners = [...new Set(boardAssets.map((a) => a.owner))].map((k) => people[k]);

  const itemHeight = (i: BoardItem) => {
    if (i.kind === "note") return 130;
    const a = byId(i.assetId);
    return a ? i.w / a.aspect + CAPTION : 200;
  };
  const W = Math.max(1400, ...items.map((i) => i.x + i.w + 200));
  const H = Math.max(900, ...items.map((i) => i.y + itemHeight(i) + 200));

  const centre = () => {
    const v = viewport.current;
    if (!v) return { x: 120, y: 120 };
    return {
      x: (v.scrollLeft + v.clientWidth / 2) / zoom - 100,
      y: (v.scrollTop + v.clientHeight / 2) / zoom - 60,
    };
  };

  const addNote = () => {
    const { x, y } = centre();
    const id = `n-${Date.now()}`;
    commit([
      ...items,
      { id, kind: "note", text: "", x, y, w: 200, tone: tones[items.length % tones.length] },
    ]);
    setSelected(id);
    setEditing(id);
  };

  const addAsset = (a: Asset) => {
    const { x, y } = centre();
    const id = `a-${a.id}-${Date.now()}`;
    commit([...items, { id, kind: "asset", assetId: a.id, x, y, w: 220 }]);
    setSelected(id);
  };

  const onPointerDown = (e: ReactPointerEvent, item: BoardItem) => {
    if (editing === item.id || e.button !== 0) return;
    e.stopPropagation();
    setSelected(item.id);
    drag.current = { id: item.id, sx: e.clientX, sy: e.clientY, ox: item.x, oy: item.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: ReactPointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const x = Math.max(0, d.ox + (e.clientX - d.sx) / zoom);
    const y = Math.max(0, d.oy + (e.clientY - d.sy) / zoom);
    setItems((list) => list.map((i) => (i.id === d.id ? { ...i, x, y } : i)));
  };
  const onPointerUp = () => {
    if (!drag.current) return;
    drag.current = null;
    setBoard(collectionId, items);
  };

  const sel = items.find((i) => i.id === selected);

  return (
    <div className="flex h-full flex-col">
      {/* Board header */}
      <div className="flex min-h-14 shrink-0 flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-4 py-2 md:px-5">
        <Link
          to="/app/collections"
          className="flex items-center gap-1.5 text-[12.5px] text-mute hover:text-ink"
        >
          <ArrowLeft className="size-4" />
          <span className="hidden sm:inline">Collections</span>
        </Link>
        <span className="hidden h-5 w-px bg-line sm:block" />
        <div className="flex min-w-0 items-center gap-2">
          <i className="size-2.5 shrink-0 rounded-[3px]" style={{ background: col.colour }} />
          <h1 className="truncate text-[14px] font-semibold">{col.name}</h1>
          <span className="hidden text-[12px] text-mute md:inline">· {col.client}</span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          {owners.length > 0 && (
            <span className="hidden md:block">
              <AvatarStack people={owners} size={24} />
            </span>
          )}
          <Segmented
            label="View"
            size="sm"
            value="board"
            onChange={(v) => v === "grid" && navigate(`/app/library?collection=${col.id}`)}
            options={[
              {
                value: "board",
                label: (
                  <>
                    <LayoutDashboard className="size-3.5" /> Board
                  </>
                ),
              },
              {
                value: "grid",
                label: (
                  <>
                    <LayoutGrid className="size-3.5" /> Grid
                  </>
                ),
              },
            ]}
          />
          <Menu
            align="right"
            width={280}
            trigger={({ toggle }) => (
              <AppButton size="sm" onClick={toggle}>
                <ImagePlus className="size-3.5" />
                <span className="hidden sm:inline">Add assets</span>
              </AppButton>
            )}
          >
            {(close) =>
              missing.length === 0 ? (
                <div className="px-2.5 py-3 text-[12.5px] text-mute">
                  Every asset in this collection is already on the board.{" "}
                  <Link
                    to={`/app/library?collection=${col.id}`}
                    className="font-medium text-ink underline"
                    onClick={close}
                  >
                    Upload more
                  </Link>
                </div>
              ) : (
                <div>
                  <div className="px-2.5 pt-1 pb-2 font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
                    Not on the board yet
                  </div>
                  {missing.map((a) => (
                    <MenuAction
                      key={a.id}
                      icon={<AssetVisual asset={a} showPlay={false} className="size-4 rounded" />}
                      onClick={() => {
                        addAsset(a);
                        close();
                      }}
                    >
                      {a.name}
                    </MenuAction>
                  ))}
                </div>
              )
            }
          </Menu>
          <IconButton label="Copy board link" onClick={() => copyLink(`/app/collections/${col.id}`)}>
            <Share2 className="size-4" strokeWidth={1.75} />
          </IconButton>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Canvas */}
        <div className="relative min-w-0 flex-1">
          <div
            ref={viewport}
            className="absolute inset-0 overflow-auto bg-paper"
            style={{
              backgroundImage: "radial-gradient(rgba(22,23,27,0.09) 1px, transparent 1px)",
              backgroundSize: `${18 * zoom}px ${18 * zoom}px`,
            }}
            onPointerDown={() => {
              setSelected(null);
              setEditing(null);
            }}
          >
            {items.length === 0 ? (
              <EmptyState
                icon={<LayoutDashboard className="size-5" />}
                title="An empty board"
                body="Add assets from this collection or drop a note to set the direction."
                action={
                  <div className="flex gap-2">
                    <AppButton onClick={addNote}>
                      <StickyNote className="size-3.5" /> Add note
                    </AppButton>
                    <AppButton
                      variant="primary"
                      onClick={() => commit(autoLayout(colAssets))}
                      disabled={!colAssets.length}
                    >
                      <Wand2 className="size-3.5" /> Lay out collection
                    </AppButton>
                  </div>
                }
              />
            ) : (
              <div style={{ width: W * zoom, height: H * zoom }} className="relative">
                <div
                  className="absolute top-0 left-0 origin-top-left"
                  style={{ width: W, height: H, transform: `scale(${zoom})` }}
                >
                  {items.map((item) => {
                    const on = selected === item.id;
                    if (item.kind === "note") {
                      const t = noteTones[item.tone ?? "sand"];
                      return (
                        <div
                          key={item.id}
                          onPointerDown={(e) => onPointerDown(e, item)}
                          onPointerMove={onPointerMove}
                          onPointerUp={onPointerUp}
                          onDoubleClick={() => setEditing(item.id)}
                          className={`absolute cursor-grab touch-none rounded-lg p-3.5 shadow-card select-none active:cursor-grabbing ${on ? "ring-2 ring-cobalt" : ""}`}
                          style={{
                            left: item.x,
                            top: item.y,
                            width: item.w,
                            minHeight: 110,
                            background: t.bg,
                            color: t.fg,
                          }}
                        >
                          <div className="font-mono text-[9.5px] tracking-[0.08em] uppercase opacity-60">
                            Note
                          </div>
                          {editing === item.id ? (
                            <textarea
                              autoFocus
                              defaultValue={item.text}
                              onPointerDown={(e) => e.stopPropagation()}
                              onBlur={(e) => {
                                const text = e.target.value.trim();
                                setEditing(null);
                                commit(items.map((i) => (i.id === item.id ? { ...i, text } : i)));
                              }}
                              onKeyDown={(e) => {
                                if (e.key === "Escape" || (e.key === "Enter" && !e.shiftKey)) {
                                  e.preventDefault();
                                  (e.target as HTMLTextAreaElement).blur();
                                }
                              }}
                              placeholder="Write a direction, a question, a shot idea…"
                              rows={3}
                              className="mt-1.5 w-full resize-none bg-transparent font-serif text-[18px] leading-[1.2] italic placeholder:opacity-50 focus:outline-none"
                            />
                          ) : (
                            <p className="mt-1.5 font-serif text-[18px] leading-[1.2] break-words italic">
                              {item.text || (
                                <span className="opacity-45">Double-click to write…</span>
                              )}
                            </p>
                          )}
                        </div>
                      );
                    }
                    const a = byId(item.assetId);
                    if (!a) return null;
                    return (
                      <figure
                        key={item.id}
                        onPointerDown={(e) => onPointerDown(e, item)}
                        onPointerMove={onPointerMove}
                        onPointerUp={onPointerUp}
                        onDoubleClick={() => navigate(`/app/library/${a.id}`)}
                        className={`absolute cursor-grab touch-none rounded-lg bg-surface p-1.5 select-none active:cursor-grabbing ${on ? "shadow-float ring-2 ring-cobalt" : "shadow-card"}`}
                        style={{ left: item.x, top: item.y, width: item.w }}
                        title="Drag to move · double-click to open"
                      >
                        <div style={{ aspectRatio: a.aspect }}>
                          <AssetVisual
                            asset={a}
                            showPlay={false}
                            className="pointer-events-none size-full rounded-md"
                          />
                        </div>
                        <figcaption className="flex items-center justify-between gap-2 px-1 pt-1.5 text-[10.5px] text-mute">
                          <span className="truncate">{a.name}</span>
                          <span className="font-mono text-faint">{a.ext}</span>
                        </figcaption>
                        {on &&
                          ["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map(
                            (p) => (
                              <span
                                key={p}
                                className={`pointer-events-none absolute size-2 rounded-[2px] border-[1.5px] border-cobalt bg-white ${p}`}
                              />
                            ),
                          )}
                      </figure>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Toolbar */}
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-xl bg-ink p-1 text-white shadow-float">
            <button
              type="button"
              title="Select and move"
              aria-label="Select and move"
              onClick={() => setSelected(null)}
              className="flex size-8 cursor-pointer items-center justify-center rounded-lg bg-white/15"
            >
              <MousePointer2 className="size-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              title="Add note"
              aria-label="Add note"
              onClick={addNote}
              className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white"
            >
              <StickyNote className="size-4" strokeWidth={1.75} />
            </button>
            {sel?.kind === "note" && (
              <button
                type="button"
                title="Change note colour"
                aria-label="Change note colour"
                onClick={() =>
                  commit(
                    items.map((i) =>
                      i.id === sel.id
                        ? { ...i, tone: tones[(tones.indexOf(i.tone ?? "sand") + 1) % tones.length] }
                        : i,
                    ),
                  )
                }
                className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white"
              >
                <span
                  className="size-4 rounded-full ring-2 ring-white/40"
                  style={{ background: noteTones[sel.tone ?? "sand"].bg }}
                />
              </button>
            )}
            {sel && (
              <button
                type="button"
                title="Remove from board"
                aria-label="Remove from board"
                onClick={() => remove(sel.id)}
                className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white"
              >
                <Trash2 className="size-4" strokeWidth={1.75} />
              </button>
            )}
            <button
              type="button"
              title="Tidy up"
              aria-label="Tidy up"
              onClick={() => {
                commit(autoLayout(boardAssets, items));
                notify({ title: "Board tidied", body: "Assets arranged into columns." });
              }}
              className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white"
            >
              <Wand2 className="size-4" strokeWidth={1.75} />
            </button>
            <span className="mx-1 h-5 w-px bg-white/15" />
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(2)))}
              className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white"
            >
              <Minus className="size-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(1)}
              className="w-11 cursor-pointer font-mono text-[10.5px] text-white/75"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setZoom((z) => Math.min(1.6, +(z + 0.1).toFixed(2)))}
              className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
        </div>

        {/* Side panel */}
        <aside className="hidden w-[280px] shrink-0 flex-col gap-5 overflow-y-auto border-l border-line bg-surface p-5 xl:flex">
          <div>
            <div className="flex items-center gap-1.5 text-[12.5px] font-semibold">
              <PaletteIcon className="size-3.5" /> Palette — extracted
            </div>
            <p className="mt-1 text-[11.5px] text-mute">From the images on this board.</p>
            <div className="mt-3 grid grid-cols-5 gap-1.5">
              {palette.map((c) => (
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
                  className="aspect-square cursor-pointer rounded-md ring-1 ring-ink/10 transition-transform hover:scale-105"
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>
          <div className="rounded-xl bg-paper p-3 ring-1 ring-line">
            <div className="grid grid-cols-2 gap-3 text-center">
              <div>
                <div className="font-display text-[22px] font-medium">{boardAssets.length}</div>
                <div className="text-[11px] text-mute">assets</div>
              </div>
              <div>
                <div className="font-display text-[22px] font-medium">
                  {items.filter((i) => i.kind === "note").length}
                </div>
                <div className="text-[11px] text-mute">notes</div>
              </div>
            </div>
          </div>
          <div className="text-[12px] leading-[1.55] text-mute">
            <div className="mb-1.5 font-medium text-ink">Tips</div>
            Drag anything to arrange it. Double-click a note to write, or an image to open it.
            Press <kbd className="font-mono">Delete</kbd> to remove the selected item. Changes save
            automatically.
          </div>
          <p className="text-[12px] leading-[1.55] text-mute">{col.description}</p>
        </aside>
      </div>
    </div>
  );
}
