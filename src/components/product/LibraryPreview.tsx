import type { ReactNode } from "react";
import {
  ArrowDownWideNarrow,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Download,
  FolderKanban,
  Globe2,
  LayoutGrid,
  LayoutTemplate,
  Library,
  List,
  MessageSquare,
  MoreHorizontal,
  Play,
  Plus,
  Search,
  Share2,
  Shapes,
  Upload,
  X,
  Layers,
  Shield,
} from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import {
  AvatarStack,
  Avatar,
  FileBadge,
  StatusDot,
  Tag,
  type Status,
} from "@/components/ui/primitives";
import { media, people } from "@/data/media";

const nav = [
  { icon: LayoutGrid, label: "Dashboard" },
  { icon: Library, label: "Libraries", active: true },
  { icon: Layers, label: "Collections" },
  { icon: Shapes, label: "Brand Assets" },
  { icon: FolderKanban, label: "Projects" },
  { icon: CheckCircle2, label: "Approvals", badge: "6" },
  { icon: Globe2, label: "Shared Portals" },
  { icon: LayoutTemplate, label: "Templates" },
];

const collections = [
  { name: "Aurelia — SS25 Campaign", color: "#2F47D0", active: true },
  { name: "Halden brand refresh", color: "#4C6A45" },
  { name: "Moodboard: Quiet Material", color: "#CC6A4B" },
  { name: "Product stills 2025", color: "#B88324" },
  { name: "Press & PR kit", color: "#6C6B67" },
];

type Item =
  | {
      kind: "image";
      src: string;
      name: string;
      type: string;
      status: Status;
      ratio: string;
      version?: string;
      selected?: boolean;
      pos?: string;
    }
  | { kind: "video"; src: string; name: string; duration: string; status: Status }
  | { kind: "logo"; name: string }
  | { kind: "palette"; name: string }
  | { kind: "pdf"; name: string; pages: number };

const items: Item[] = [
  {
    kind: "image",
    src: media.portrait,
    name: "AUR_SS25_Look07.tif",
    type: "TIF",
    status: "approved",
    ratio: "4/5",
    version: "v3",
    selected: true,
  },
  { kind: "logo", name: "Aurelia_Wordmark.svg" },
  {
    kind: "image",
    src: media.dunes,
    name: "Location_Merzouga_012.dng",
    type: "RAW",
    status: "approved",
    ratio: "5/4",
  },
  {
    kind: "video",
    src: media.stairs,
    name: "Teaser_Stairwell_cut2.mp4",
    duration: "0:24",
    status: "review",
  },
  {
    kind: "image",
    src: media.vases,
    name: "Still_Vessels_04.tif",
    type: "TIF",
    status: "approved",
    ratio: "4/5",
    version: "v2",
  },
  { kind: "palette", name: "SS25_Palette.ase" },
  {
    kind: "image",
    src: media.skincare,
    name: "Serum_Hero_Sage.psd",
    type: "PSD",
    status: "review",
    ratio: "1/1",
    version: "v5",
  },
  {
    kind: "image",
    src: media.leaves,
    name: "Texture_Fern_Dark.jpg",
    type: "JPG",
    status: "draft",
    ratio: "5/4",
  },
  { kind: "pdf", name: "SS25_Lookbook.pdf", pages: 32 },
  {
    kind: "image",
    src: media.studio,
    name: "BTS_Studio_Light_09.jpg",
    type: "JPG",
    status: "changes",
    ratio: "5/4",
  },
  {
    kind: "image",
    src: media.moodboard,
    name: "Mood_Material_Ref.jpg",
    type: "JPG",
    status: "approved",
    ratio: "5/4",
  },
];

function CardMeta({
  name,
  type,
  status,
  version,
}: {
  name: string;
  type?: string;
  status?: Status;
  version?: string;
}) {
  return (
    <div className="flex items-center gap-1.5 px-0.5 pt-1.5 pb-0.5">
      {status && <StatusDot status={status} />}
      <span className="truncate text-[10.5px] text-ink-3">{name}</span>
      {version && (
        <span className="ml-auto shrink-0 font-mono text-[9.5px] text-faint">{version}</span>
      )}
      {!version && type && (
        <span className="ml-auto shrink-0 font-mono text-[9.5px] text-faint">{type}</span>
      )}
    </div>
  );
}

function AssetCard({ item }: { item: Item }) {
  if (item.kind === "image") {
    return (
      <div className="group/card mb-3 break-inside-avoid">
        <div
          className={`relative overflow-hidden rounded-[10px] bg-slate ${item.selected ? "ring-2 ring-cobalt ring-offset-2 ring-offset-surface" : ""}`}
          style={{ aspectRatio: item.ratio }}
        >
          <img
            src={item.src}
            alt=""
            className="size-full object-cover transition-transform duration-500 group-hover/card:scale-[1.03]"
          />
          <FileBadge type={item.type} className="absolute top-2 left-2" />
          {!item.selected && (
            <span className="absolute right-2 bottom-2 flex gap-1 opacity-0 transition-opacity duration-200 group-hover/card:opacity-100">
              {[Download, Share2].map((Icon, i) => (
                <span
                  key={i}
                  className="flex size-6 items-center justify-center rounded-md bg-white/90 text-ink shadow-sm backdrop-blur"
                >
                  <Icon className="size-3" strokeWidth={2} />
                </span>
              ))}
            </span>
          )}
          {item.selected && (
            <span className="absolute top-2 right-2 flex size-[18px] items-center justify-center rounded-[5px] bg-cobalt text-white">
              <svg
                viewBox="0 0 12 12"
                className="size-2.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M2.5 6.2 5 8.5l4.5-5" />
              </svg>
            </span>
          )}
        </div>
        <CardMeta name={item.name} status={item.status} version={item.version} type={item.type} />
      </div>
    );
  }
  if (item.kind === "video") {
    return (
      <div className="mb-3 break-inside-avoid">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] bg-slate">
          <img src={item.src} alt="" className="size-full object-cover" />
          <FileBadge type="MP4" className="absolute top-2 left-2" />
          <span className="absolute inset-0 m-auto flex size-8 items-center justify-center rounded-full bg-white/85 backdrop-blur">
            <Play className="ml-0.5 size-3.5 fill-ink text-ink" />
          </span>
          <span className="absolute right-2 bottom-2 rounded bg-ink/70 px-1.5 py-0.5 font-mono text-[9.5px] text-white">
            {item.duration}
          </span>
        </div>
        <CardMeta name={item.name} status={item.status} type="MP4" />
      </div>
    );
  }
  if (item.kind === "logo") {
    return (
      <div className="mb-3 break-inside-avoid">
        <div className="relative flex aspect-[4/3] items-center justify-center rounded-[10px] bg-[#EFE8DC] ring-1 ring-line ring-inset">
          <span className="font-serif text-[30px] tracking-[0.02em] text-[#3B2F25] italic">
            Aurelia
          </span>
          <FileBadge type="SVG" className="absolute top-2 left-2" />
          <Tag tone="cobalt" className="absolute right-2 bottom-2 !h-[18px] !text-[9.5px]">
            Brand
          </Tag>
        </div>
        <CardMeta name={item.name} status="approved" type="SVG" />
      </div>
    );
  }
  if (item.kind === "palette") {
    return (
      <div className="mb-3 break-inside-avoid">
        <div className="relative flex aspect-[4/3] overflow-hidden rounded-[10px]">
          {["#5B5A3E", "#A99C84", "#CFC6B4", "#E8E1D3", "#2A2620"].map((c) => (
            <span key={c} className="flex-1" style={{ background: c }} />
          ))}
          <FileBadge type="ASE" className="absolute top-2 left-2" />
        </div>
        <CardMeta name={item.name} status="approved" type="ASE" />
      </div>
    );
  }
  return (
    <div className="mb-3 break-inside-avoid">
      <div className="relative flex aspect-[4/3] items-end gap-1.5 overflow-hidden rounded-[10px] bg-slate p-3">
        <div className="h-[86%] w-[46%] rounded-[3px] bg-surface p-2 shadow-sm">
          <div className="h-[55%] overflow-hidden rounded-[2px]">
            <img src={media.portrait} alt="" className="size-full object-cover" />
          </div>
          <div className="mt-1.5 h-1 w-3/4 rounded bg-ink/70" />
          <div className="mt-1 h-1 w-1/2 rounded bg-ink/20" />
        </div>
        <div className="h-[86%] w-[46%] rounded-[3px] bg-surface p-2 shadow-sm">
          <div className="h-1 w-2/3 rounded bg-ink/70" />
          <div className="mt-1 h-1 w-full rounded bg-ink/15" />
          <div className="mt-1 h-1 w-5/6 rounded bg-ink/15" />
          <div className="mt-2 h-[45%] overflow-hidden rounded-[2px]">
            <img src={media.vases} alt="" className="size-full object-cover" />
          </div>
        </div>
        <FileBadge type="PDF" className="absolute top-2 left-2" />
        <span className="absolute top-2 right-2 font-mono text-[9.5px] text-mute">
          {item.pages} pp
        </span>
      </div>
      <CardMeta name={item.name} status="approved" type="PDF" />
    </div>
  );
}

function Meta({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3 py-[5px]">
      <span className="font-mono text-[10px] tracking-[0.04em] text-faint uppercase">{label}</span>
      <span className="truncate text-right text-[11px] text-ink-2">{children}</span>
    </div>
  );
}

export default function LibraryPreview() {
  return (
    <div className="flex h-[740px] flex-col bg-surface text-ink select-none">
      {/* App top bar */}
      <div className="flex h-[52px] shrink-0 items-center gap-4 border-b border-line px-4">
        <div className="flex w-[180px] items-center gap-2">
          <LogoMark size={20} />
          <span className="text-[12.5px] font-semibold">Northfold Studio</span>
          <ChevronDown className="size-3.5 text-faint" />
        </div>
        <div className="flex h-8 w-[420px] items-center gap-2 rounded-lg bg-slate px-3 text-[12px] text-faint">
          <Search className="size-3.5" />
          Search 18,402 assets by name, tag, colour or person
          <span className="ml-auto rounded bg-surface px-1.5 font-mono text-[10px] text-mute ring-1 ring-line">
            ⌘K
          </span>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <AvatarStack people={[people.mara, people.ines, people.theo, people.daniel]} size={24} />
          <span className="flex h-8 items-center gap-1.5 rounded-lg px-3 text-[12px] font-medium ring-1 ring-line-strong">
            <Share2 className="size-3.5" /> Share
          </span>
          <span className="flex h-8 items-center gap-1.5 rounded-lg bg-cobalt px-3 text-[12px] font-medium text-white">
            <Upload className="size-3.5" /> Upload
          </span>
        </div>
      </div>

      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <aside className="flex w-[212px] shrink-0 flex-col border-r border-line bg-paper-2/40 px-3 py-4">
          <nav className="space-y-0.5">
            {nav.map(({ icon: Icon, label, active, badge }) => (
              <div
                key={label}
                className={`flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-[12.5px] ${active ? "bg-surface font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-line" : "text-ink-3"}`}
              >
                <Icon
                  className={`size-[15px] ${active ? "text-cobalt" : "text-mute"}`}
                  strokeWidth={1.75}
                />
                {label}
                {badge && (
                  <span className="ml-auto rounded-full bg-clay px-1.5 text-[10px] leading-4 font-semibold text-white">
                    {badge}
                  </span>
                )}
              </div>
            ))}
          </nav>

          <div className="mt-6 flex items-center justify-between px-2.5 font-mono text-[10px] tracking-[0.08em] text-faint uppercase">
            Collections <Plus className="size-3" />
          </div>
          <div className="mt-2 space-y-0.5">
            {collections.map((c) => (
              <div
                key={c.name}
                className={`flex h-7 items-center gap-2.5 rounded-md px-2.5 text-[12px] ${c.active ? "bg-cobalt-mist text-ink" : "text-ink-3"}`}
              >
                <span className="size-2 rounded-[2px]" style={{ background: c.color }} />
                <span className="truncate">{c.name}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto rounded-xl bg-surface p-3 ring-1 ring-line">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium">Storage</span>
              <span className="font-mono text-[10px] text-faint">412 GB / 1 TB</span>
            </div>
            <div className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-slate">
              <span className="w-[24%] bg-cobalt" />
              <span className="w-[11%] bg-clay" />
              <span className="w-[6%] bg-moss" />
            </div>
            <div className="mt-2 flex gap-3 text-[10px] text-mute">
              <span className="flex items-center gap-1">
                <i className="size-1.5 rounded-full bg-cobalt" />
                Images
              </span>
              <span className="flex items-center gap-1">
                <i className="size-1.5 rounded-full bg-clay" />
                Video
              </span>
              <span className="flex items-center gap-1">
                <i className="size-1.5 rounded-full bg-moss" />
                Docs
              </span>
            </div>
          </div>
        </aside>

        {/* Main library */}
        <main className="relative min-w-0 flex-1 overflow-hidden px-6 pt-5">
          <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-faint">
            Libraries <ChevronRight className="size-3" /> Aurelia{" "}
            <ChevronRight className="size-3" /> <span className="text-ink-3">SS25 Campaign</span>
          </div>
          <div className="mt-2 flex items-end justify-between">
            <div>
              <h3 className="font-display text-[22px] font-semibold tracking-[-0.02em]">
                SS25 Campaign
              </h3>
              <p className="mt-0.5 text-[11.5px] text-mute">
                1,284 assets · 4 collaborators · Updated 4 min ago
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[11.5px] text-ink-3 ring-1 ring-line">
                <ArrowDownWideNarrow className="size-3.5" /> Recently added
              </span>
              <span className="flex h-7 items-center rounded-md bg-slate p-0.5">
                <span className="flex h-6 w-7 items-center justify-center rounded-[5px] bg-surface shadow-sm">
                  <LayoutGrid className="size-3.5" />
                </span>
                <span className="flex h-6 w-7 items-center justify-center text-mute">
                  <List className="size-3.5" />
                </span>
              </span>
            </div>
          </div>

          {/* Filters */}
          <div className="mt-4 flex items-center gap-1.5 border-b border-line pb-4">
            {[
              ["Type", "Image, Video"],
              ["Status", "Approved"],
              ["Rights", "Licensed"],
            ].map(([k, v]) => (
              <span
                key={k}
                className="flex h-7 items-center gap-1 rounded-full bg-ink pr-2 pl-3 text-[11px] font-medium whitespace-nowrap text-surface"
              >
                <span className="text-white/50">{k}</span> {v}
                <X className="ml-0.5 size-3 text-white/50" strokeWidth={2.25} />
              </span>
            ))}
            <span className="flex h-7 items-center gap-1.5 rounded-full px-2.5 text-[11px] whitespace-nowrap text-ink-3 ring-1 ring-line">
              Colour
              <span className="flex -space-x-0.5">
                {["#5B5A3E", "#CFC6B4", "#CC6A4B"].map((c) => (
                  <i
                    key={c}
                    className="size-2.5 rounded-full ring-1 ring-surface"
                    style={{ background: c }}
                  />
                ))}
              </span>
            </span>
            <span className="flex h-7 items-center gap-1 rounded-full border border-dashed border-line-strong px-2.5 text-[11px] whitespace-nowrap text-mute">
              <Plus className="size-3" /> Filter
            </span>
            <span className="ml-auto font-mono text-[10.5px] whitespace-nowrap text-faint">
              312 results
            </span>
          </div>

          <div className="mt-4 columns-4 gap-3">
            {items.map((item) => (
              <AssetCard key={item.name} item={item} />
            ))}
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface to-transparent" />
        </main>

        {/* File details */}
        <aside className="w-[292px] shrink-0 overflow-hidden border-l border-line px-4 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-semibold">File details</span>
            <div className="flex items-center gap-2 text-mute">
              <Share2 className="size-3.5" />
              <MoreHorizontal className="size-4" />
            </div>
          </div>
          <div className="relative mt-3 h-[150px] overflow-hidden rounded-xl bg-slate">
            <img src={media.portrait} alt="" className="size-full object-cover object-[50%_22%]" />
            <span className="absolute bottom-2 left-2 rounded-md bg-white/85 px-1.5 py-0.5 font-mono text-[9.5px] text-ink backdrop-blur">
              v3 of 3
            </span>
          </div>
          <div className="mt-3">
            <div className="text-[12.5px] font-medium">AUR_SS25_Look07.tif</div>
            <div className="mt-0.5 text-[10.5px] text-mute">Uploaded by Inès Moreau · 12 Feb</div>
          </div>

          <div className="mt-3 flex gap-4 border-b border-line text-[11px]">
            <span className="border-b-[1.5px] border-ink pb-2 font-medium">Details</span>
            <span className="pb-2 text-mute">Comments 4</span>
            <span className="pb-2 text-mute">Versions 3</span>
          </div>

          <div className="mt-3 flex items-center gap-2 rounded-lg bg-moss-soft px-2.5 py-2">
            <CheckCircle2 className="size-3.5 text-moss" />
            <span className="text-[11px] text-moss">
              <b className="font-semibold">Approved</b> by Mara Lindqvist · 2h ago
            </span>
          </div>

          <div className="mt-2 divide-y divide-line/70">
            <Meta label="Format">TIFF · 16-bit</Meta>
            <Meta label="Dimensions">6000 × 7500 px</Meta>
            <Meta label="Size">148.2 MB</Meta>
            <Meta label="Profile">Adobe RGB (1998)</Meta>
            <Meta label="Credit">Studio Kade / R. Adeyemi</Meta>
          </div>

          <div className="mt-3 rounded-lg p-2.5 ring-1 ring-line">
            <div className="flex items-center gap-1.5 text-[11px] font-medium">
              <Shield className="size-3.5 text-cobalt" strokeWidth={1.75} /> Usage rights
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1">
              <Tag tone="cobalt">Web</Tag>
              <Tag tone="cobalt">Print</Tag>
              <Tag tone="cobalt">OOH</Tag>
              <Tag>EU + UK</Tag>
            </div>
            <div className="mt-1.5 font-mono text-[10px] text-mute">Licensed until 14 Mar 2026</div>
          </div>

          <div className="mt-3">
            <div className="font-mono text-[10px] tracking-[0.04em] text-faint uppercase">
              Palette
            </div>
            <div className="mt-1.5 flex gap-1">
              {["#5B5A3E", "#7D7A5C", "#CFC6B4", "#E8E1D3", "#2A2620"].map((c) => (
                <span
                  key={c}
                  className="h-5 flex-1 rounded-[4px] ring-1 ring-ink/5"
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-1">
            {["Campaign", "Portrait", "Linen", "Olive", "SS25"].map((t) => (
              <Tag key={t} tone="outline">
                #{t.toLowerCase()}
              </Tag>
            ))}
          </div>

          <div className="mt-4 space-y-2.5">
            <div className="flex items-start gap-2">
              <Avatar person={people.theo} size={20} />
              <div className="text-[10.5px] leading-snug text-ink-3">
                <b className="font-medium text-ink">Theo</b> left a comment on v3
                <div className="mt-0.5 flex items-center gap-1 text-faint">
                  <MessageSquare className="size-3" /> “Crop works for the 4:5 placements.”
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Avatar person={people.ines} size={20} />
              <div className="text-[10.5px] leading-snug text-ink-3">
                <b className="font-medium text-ink">Inès</b> uploaded v3{" "}
                <span className="text-faint">· replaced v2</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
