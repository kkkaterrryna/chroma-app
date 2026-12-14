import { media, type PersonKey } from "@/data/media";
import type { Status } from "@/components/ui/primitives";

/** The signed-in user in the product preview. */
export const ME: PersonKey = "ines";

export type CollectionId = string;

export type Collection = {
  id: CollectionId;
  name: string;
  client: string;
  colour: string;
  description: string;
};

export const initialCollections: Collection[] = [
  {
    id: "aurelia",
    name: "Aurelia — SS25 Campaign",
    client: "Aurelia",
    colour: "#2F47D0",
    description: "Campaign selects, locations and brand files for the Spring Summer 25 launch.",
  },
  {
    id: "halden",
    name: "Halden brand refresh",
    client: "Halden & Co.",
    colour: "#4C6A45",
    description: "Product heroes, identity and guidelines for the skincare relaunch.",
  },
  {
    id: "quiet",
    name: "Moodboard: Quiet Material",
    client: "Internal",
    colour: "#B88324",
    description: "Texture and material references — tactile, sun-washed, a little unpolished.",
  },
  {
    id: "stills",
    name: "Product stills 2025",
    client: "Kinsey Parke",
    colour: "#CC6A4B",
    description: "Menu and retail stills for the Kinsey Parke refresh.",
  },
  {
    id: "press",
    name: "Press & PR kit",
    client: "Northfold",
    colour: "#6C6B67",
    description: "Studio imagery, releases and bios for press requests.",
  },
];

export const collectionColours = [
  "#2F47D0",
  "#4C6A45",
  "#B88324",
  "#CC6A4B",
  "#6B2E3A",
  "#5C7E8C",
  "#6C6B67",
];

export type AssetKind = "image" | "video" | "document" | "brand";
export type Visual =
  | "logo-aurelia"
  | "logo-halden"
  | "palette-ss25"
  | "pdf-lookbook"
  | "pdf-guidelines"
  | "pdf-press"
  | "type-specimen";
export type Rights = "owned" | "licensed" | "expiring";
export type ColourFamily = "warm" | "neutral" | "green" | "blue" | "dark";

export type Comment = {
  id: string;
  by: PersonKey;
  text: string;
  when: string;
  version: number;
  /** Optional pin position on the image, in percent. */
  pin?: { x: number; y: number };
  resolved?: boolean;
};

export type Asset = {
  id: string;
  name: string;
  ext: string;
  kind: AssetKind;
  collection: CollectionId;
  src?: string;
  visual?: Visual;
  /** Width / height, used for the masonry grid. */
  aspect: number;
  status: Status;
  version: number;
  owner: PersonKey;
  updated: string;
  updatedAt: number;
  sizeMb: number;
  dims: string;
  duration?: string;
  colour: ColourFamily;
  palette: string[];
  rights: Rights;
  rightsNote: string;
  credit: string;
  tags: string[];
  favourite?: boolean;
  comments: Comment[];
  versionNotes: string[];
  /** Files added in this browser session (object URLs are not persisted). */
  uploaded?: boolean;
};

/**
 * Older versions are simulated with colour grading so version switching and
 * side-by-side comparison show a believable difference.
 */
export function versionFilter(version: number, latest: number) {
  const age = latest - version;
  if (age <= 0) return "none";
  if (age === 1) return "saturate(0.82) sepia(0.14) brightness(1.03)";
  if (age === 2) return "saturate(0.6) contrast(0.9) brightness(1.08)";
  return "saturate(0.4) contrast(0.85) brightness(1.12)";
}

const c = (
  id: string,
  by: PersonKey,
  text: string,
  when: string,
  version: number,
  pin?: { x: number; y: number },
): Comment => ({ id, by, text, when, version, pin });

export const initialAssets: Asset[] = [
  {
    id: "aur-look07",
    name: "AUR_SS25_Look07",
    ext: "TIF",
    kind: "image",
    collection: "aurelia",
    src: media.portrait,
    aspect: 0.8,
    status: "review",
    version: 3,
    owner: "ines",
    updated: "2h ago",
    updatedAt: 100,
    sizeMb: 148.2,
    dims: "6000 × 7500",
    colour: "green",
    palette: ["#5B5A3E", "#7A7652", "#CFC6B4", "#E8E1D3", "#2A2620"],
    rights: "licensed",
    rightsNote: "Web, Print, OOH · EU + UK · until 14 Mar 2026",
    credit: "Studio Kade / R. Adeyemi",
    tags: ["campaign", "portrait", "linen", "ss25"],
    favourite: true,
    comments: [
      c(
        "c1",
        "daniel",
        "Can we warm the shadow on the shoulder? It reads a bit cold next to Look 06.",
        "Yesterday",
        2,
        { x: 62, y: 38 },
      ),
      c(
        "c2",
        "ines",
        "Done in v3 — also lifted the sage by 4% to match the wall swatch.",
        "Yesterday",
        3,
      ),
      c(
        "c3",
        "mara",
        "Crop works for 4:5 and 9:16. Approving once Daniel signs off.",
        "2h ago",
        3,
        { x: 40, y: 70 },
      ),
    ],
    versionNotes: [
      "First selects from shoot",
      "Retouch skin, lift sage",
      "Warmer shadows, final crop",
    ],
  },
  {
    id: "aur-look12",
    name: "AUR_SS25_Look12_Bag",
    ext: "TIF",
    kind: "image",
    collection: "aurelia",
    src: media.handbag,
    aspect: 0.8,
    status: "approved",
    version: 2,
    owner: "ines",
    updated: "Yesterday",
    updatedAt: 96,
    sizeMb: 131.6,
    dims: "6000 × 7500",
    colour: "warm",
    palette: ["#8A4F2A", "#B8743F", "#E9E1D2", "#CFC3B0", "#3B2A1E"],
    rights: "licensed",
    rightsNote: "Web, Print · Worldwide · until 14 Mar 2026",
    credit: "Studio Kade / R. Adeyemi",
    tags: ["campaign", "accessories", "leather", "ss25"],
    comments: [c("c1", "mara", "Hero for the accessories drop. Approved.", "Yesterday", 2)],
    versionNotes: ["Selects", "Colour match to product sample"],
  },
  {
    id: "aur-teaser",
    name: "Teaser_Stairwell_cut",
    ext: "MP4",
    kind: "video",
    collection: "aurelia",
    src: media.stairs,
    aspect: 1,
    status: "approved",
    version: 4,
    owner: "theo",
    updated: "3h ago",
    updatedAt: 99,
    sizeMb: 412.4,
    dims: "3840 × 2160",
    duration: "0:24",
    colour: "neutral",
    palette: ["#8E8679", "#B9B0A2", "#5E574D", "#D8D0C3", "#2D2924"],
    rights: "owned",
    rightsNote: "Commissioned · all channels · perpetual",
    credit: "Northfold Motion",
    tags: ["teaser", "motion", "architecture", "ss25"],
    comments: [],
    versionNotes: ["Rough cut", "Music v2", "Grade pass", "Final 24s cut"],
  },
  {
    id: "aur-merzouga",
    name: "Location_Merzouga_012",
    ext: "CR3",
    kind: "image",
    collection: "aurelia",
    src: media.dunes,
    aspect: 1.25,
    status: "draft",
    version: 1,
    owner: "ruth",
    updated: "2 days ago",
    updatedAt: 90,
    sizeMb: 54.8,
    dims: "8256 × 5504",
    colour: "warm",
    palette: ["#E3B99A", "#C99A82", "#B8A5C2", "#F0D8C4", "#8C6F69"],
    rights: "owned",
    rightsNote: "Location scout · internal use only",
    credit: "Ruth Adeyemi",
    tags: ["location", "desert", "dusk"],
    comments: [],
    versionNotes: ["Original RAW"],
  },
  {
    id: "aur-etretat",
    name: "Location_Etretat_004",
    ext: "JPG",
    kind: "image",
    collection: "aurelia",
    src: media.cliffs,
    aspect: 1.25,
    status: "approved",
    version: 1,
    owner: "ruth",
    updated: "4 days ago",
    updatedAt: 84,
    sizeMb: 18.2,
    dims: "6000 × 4000",
    colour: "blue",
    palette: ["#3E6E6C", "#8FA3A1", "#D9D6CC", "#B5B2A5", "#2C3B3A"],
    rights: "owned",
    rightsNote: "Location scout · all channels",
    credit: "Ruth Adeyemi",
    tags: ["location", "coast", "overcast"],
    comments: [],
    versionNotes: ["Original"],
  },
  {
    id: "aur-arco",
    name: "Location_Casa_Arco_07",
    ext: "JPG",
    kind: "image",
    collection: "aurelia",
    src: media.arch,
    aspect: 1.25,
    status: "review",
    version: 2,
    owner: "ruth",
    updated: "5h ago",
    updatedAt: 98,
    sizeMb: 21.7,
    dims: "6000 × 4800",
    colour: "warm",
    palette: ["#F2EBE0", "#C4703F", "#E2C9A8", "#8F5A3A", "#D8CDBF"],
    rights: "expiring",
    rightsNote: "Location release · expires 30 Apr 2025",
    credit: "Ruth Adeyemi",
    tags: ["location", "interior", "arch", "mediterranean"],
    comments: [
      c("c1", "ruth", "Second set with the door open — more light on the tiles.", "5h ago", 2, {
        x: 52,
        y: 64,
      }),
    ],
    versionNotes: ["Door closed", "Door open, warmer floor"],
  },
  {
    id: "aur-wordmark",
    name: "Aurelia_Wordmark",
    ext: "SVG",
    kind: "brand",
    collection: "aurelia",
    visual: "logo-aurelia",
    aspect: 1.33,
    status: "approved",
    version: 4,
    owner: "theo",
    updated: "1 week ago",
    updatedAt: 70,
    sizeMb: 0.04,
    dims: "Vector",
    colour: "neutral",
    palette: ["#F2EDE4", "#16171B"],
    rights: "owned",
    rightsNote: "Client brand asset · follow guidelines",
    credit: "Aurelia in-house",
    tags: ["logo", "brand", "primary"],
    comments: [],
    versionNotes: ["Initial", "Kerning", "Optical sizes", "Final master"],
  },
  {
    id: "aur-palette",
    name: "SS25_Palette",
    ext: "ASE",
    kind: "brand",
    collection: "aurelia",
    visual: "palette-ss25",
    aspect: 1,
    status: "approved",
    version: 2,
    owner: "ines",
    updated: "1 week ago",
    updatedAt: 68,
    sizeMb: 0.01,
    dims: "5 swatches",
    colour: "warm",
    palette: ["#E8E1D3", "#CFC6B4", "#A99C84", "#5B5A3E", "#2A2620"],
    rights: "owned",
    rightsNote: "Internal · campaign palette",
    credit: "Northfold Studio",
    tags: ["palette", "colour", "ss25"],
    comments: [],
    versionNotes: ["Draft", "Final"],
  },
  {
    id: "aur-lookbook",
    name: "SS25_Lookbook",
    ext: "PDF",
    kind: "document",
    collection: "aurelia",
    visual: "pdf-lookbook",
    aspect: 0.77,
    status: "changes",
    version: 2,
    owner: "ines",
    updated: "Yesterday",
    updatedAt: 95,
    sizeMb: 38.4,
    dims: "32 pages",
    colour: "neutral",
    palette: ["#F4EFE6", "#5B5A3E", "#16171B"],
    rights: "owned",
    rightsNote: "Client deliverable",
    credit: "Northfold Studio",
    tags: ["lookbook", "print", "ss25"],
    comments: [
      c("c1", "mara", "Swap spread 6 for Look 12 — the bag needs a full page.", "Yesterday", 2),
    ],
    versionNotes: ["First layout", "Spreads 1–16 revised"],
  },
  {
    id: "hal-serum",
    name: "Serum_Hero_Sage",
    ext: "PSD",
    kind: "image",
    collection: "halden",
    src: media.skincare,
    aspect: 1,
    status: "review",
    version: 5,
    owner: "ines",
    updated: "40m ago",
    updatedAt: 101,
    sizeMb: 286.1,
    dims: "5000 × 5000",
    colour: "green",
    palette: ["#9DAA94", "#C8CFBF", "#B07A3E", "#EDEAE2", "#5D6B57"],
    rights: "owned",
    rightsNote: "Commissioned · all channels · perpetual",
    credit: "Northfold Studio",
    tags: ["product", "skincare", "hero", "launch"],
    comments: [
      c(
        "c1",
        "daniel",
        "Can we warm the shadow on the dropper? It reads a bit cold next to the jar.",
        "1h ago",
        4,
        { x: 47, y: 30 },
      ),
      c("c2", "ines", "Done in v5 — also lifted the sage by 4%.", "40m ago", 5),
    ],
    versionNotes: ["Comp", "Retouch", "Label clean-up", "Shadow pass", "Warmer dropper, sage +4%"],
  },
  {
    id: "hal-parfum",
    name: "Eau_de_Parfum_Stone",
    ext: "TIF",
    kind: "image",
    collection: "halden",
    src: media.perfume,
    aspect: 0.8,
    status: "changes",
    version: 3,
    owner: "theo",
    updated: "Yesterday",
    updatedAt: 94,
    sizeMb: 122.9,
    dims: "6000 × 7500",
    colour: "warm",
    palette: ["#B5732E", "#E3CFA9", "#7C4F25", "#CDBB98", "#3A2A1A"],
    rights: "owned",
    rightsNote: "Commissioned · all channels · perpetual",
    credit: "Northfold Studio",
    tags: ["product", "fragrance", "hero"],
    comments: [
      c("c1", "daniel", "Shadow on the cap is too hard — soften and re-submit.", "Yesterday", 3, {
        x: 50,
        y: 32,
      }),
    ],
    versionNotes: ["Comp", "Stone texture", "Light pass"],
  },
  {
    id: "hal-logo",
    name: "Halden_Logo_Primary",
    ext: "SVG",
    kind: "brand",
    collection: "halden",
    visual: "logo-halden",
    aspect: 1.33,
    status: "approved",
    version: 6,
    owner: "theo",
    updated: "2 weeks ago",
    updatedAt: 60,
    sizeMb: 0.03,
    dims: "Vector",
    colour: "green",
    palette: ["#23362B", "#ECE6D8"],
    rights: "owned",
    rightsNote: "Client brand asset · follow guidelines",
    credit: "Northfold Studio",
    tags: ["logo", "brand", "primary"],
    comments: [],
    versionNotes: ["Sketch", "Grid", "Weight", "Counter", "Spacing", "Master"],
  },
  {
    id: "hal-guidelines",
    name: "Halden_Brand_Guidelines_2025",
    ext: "PDF",
    kind: "document",
    collection: "halden",
    visual: "pdf-guidelines",
    aspect: 0.77,
    status: "approved",
    version: 3,
    owner: "mara",
    updated: "3 days ago",
    updatedAt: 86,
    sizeMb: 24.6,
    dims: "48 pages",
    colour: "green",
    palette: ["#23362B", "#ECE6D8", "#B5643F"],
    rights: "owned",
    rightsNote: "Shared via brand portal",
    credit: "Northfold Studio",
    tags: ["guidelines", "brand", "portal"],
    comments: [],
    versionNotes: ["Draft", "Review", "Published"],
  },
  {
    id: "hal-type",
    name: "Halden_Grotesk",
    ext: "OTF",
    kind: "brand",
    collection: "halden",
    visual: "type-specimen",
    aspect: 1,
    status: "approved",
    version: 1,
    owner: "theo",
    updated: "3 weeks ago",
    updatedAt: 50,
    sizeMb: 0.4,
    dims: "3 weights",
    colour: "neutral",
    palette: ["#ECE6D8", "#23362B"],
    rights: "licensed",
    rightsNote: "Desktop + web licence · 25 seats",
    credit: "Foundry Ostra",
    tags: ["typeface", "brand"],
    comments: [],
    versionNotes: ["Licensed"],
  },
  {
    id: "q-vessels",
    name: "Still_Vessels_04",
    ext: "TIF",
    kind: "image",
    collection: "quiet",
    src: media.vases,
    aspect: 0.8,
    status: "approved",
    version: 2,
    owner: "ines",
    updated: "Yesterday",
    updatedAt: 93,
    sizeMb: 96.3,
    dims: "6000 × 7500",
    colour: "warm",
    palette: ["#C9B79C", "#E8DFD0", "#3A3530", "#A8957A", "#F3EEE6"],
    rights: "owned",
    rightsNote: "Studio library · all channels",
    credit: "Northfold Studio",
    tags: ["still life", "ceramic", "material"],
    comments: [],
    versionNotes: ["Selects", "Final grade"],
  },
  {
    id: "q-pampas",
    name: "Dried_Pampas_Plaster",
    ext: "JPG",
    kind: "image",
    collection: "quiet",
    src: media.pampas,
    aspect: 0.8,
    status: "draft",
    version: 1,
    owner: "mara",
    updated: "3 days ago",
    updatedAt: 85,
    sizeMb: 14.1,
    dims: "4000 × 5000",
    colour: "neutral",
    palette: ["#8C857B", "#D7C8AE", "#2B2B2B", "#B3A58D", "#6E685F"],
    rights: "licensed",
    rightsNote: "Stock · web only · single use",
    credit: "Free stock library",
    tags: ["reference", "interior", "texture"],
    comments: [],
    versionNotes: ["Original"],
  },
  {
    id: "q-fern",
    name: "Texture_Fern_Dark",
    ext: "JPG",
    kind: "image",
    collection: "quiet",
    src: media.leaves,
    aspect: 1,
    status: "approved",
    version: 1,
    owner: "ruth",
    updated: "1 week ago",
    updatedAt: 66,
    sizeMb: 12.4,
    dims: "5000 × 5000",
    colour: "green",
    palette: ["#1F3A24", "#3E6B3D", "#0E1A10", "#6F9460", "#2B4A2C"],
    rights: "owned",
    rightsNote: "Studio library · all channels",
    credit: "Ruth Adeyemi",
    tags: ["texture", "botanical", "dark"],
    comments: [],
    versionNotes: ["Original"],
  },
  {
    id: "q-material",
    name: "Mood_Material_Refs",
    ext: "JPG",
    kind: "image",
    collection: "quiet",
    src: media.moodboard,
    aspect: 1.25,
    status: "draft",
    version: 1,
    owner: "mara",
    updated: "4 days ago",
    updatedAt: 83,
    sizeMb: 9.8,
    dims: "5000 × 4000",
    colour: "warm",
    palette: ["#C5704B", "#2E3D63", "#E9E1D2", "#5B6B47", "#B89B72"],
    rights: "owned",
    rightsNote: "Internal reference",
    credit: "Mara Lindqvist",
    tags: ["moodboard", "swatches", "reference"],
    comments: [],
    versionNotes: ["Original"],
  },
  {
    id: "st-figs",
    name: "Menu_Figs_Honey_Overhead",
    ext: "JPG",
    kind: "image",
    collection: "stills",
    src: media.figs,
    aspect: 1,
    status: "review",
    version: 2,
    owner: "theo",
    updated: "6h ago",
    updatedAt: 97,
    sizeMb: 22.5,
    dims: "5000 × 5000",
    colour: "warm",
    palette: ["#6B2E3A", "#D9A441", "#E9E2D6", "#B88A5E", "#4A2A30"],
    rights: "owned",
    rightsNote: "Commissioned · menu, social",
    credit: "Theo Park",
    tags: ["food", "overhead", "menu"],
    comments: [
      c("c1", "theo", "Second plate with fewer figs to give the bread room.", "6h ago", 2, {
        x: 70,
        y: 66,
      }),
    ],
    versionNotes: ["Busy plate", "Simplified plate"],
  },
  {
    id: "pr-bts",
    name: "BTS_Studio_Light_09",
    ext: "JPG",
    kind: "image",
    collection: "press",
    src: media.studio,
    aspect: 1.25,
    status: "approved",
    version: 1,
    owner: "mara",
    updated: "1 week ago",
    updatedAt: 64,
    sizeMb: 16.9,
    dims: "6000 × 4800",
    colour: "neutral",
    palette: ["#E9E3D8", "#8B6F55", "#C7B9A5", "#4A3F35", "#F6F2EB"],
    rights: "owned",
    rightsNote: "Press use · credit required",
    credit: "Northfold Studio",
    tags: ["studio", "press", "behind the scenes"],
    comments: [],
    versionNotes: ["Original"],
  },
  {
    id: "pr-release",
    name: "Press_Release_SS25",
    ext: "PDF",
    kind: "document",
    collection: "press",
    visual: "pdf-press",
    aspect: 0.77,
    status: "draft",
    version: 1,
    owner: "mara",
    updated: "Today",
    updatedAt: 99.5,
    sizeMb: 1.2,
    dims: "2 pages",
    colour: "neutral",
    palette: ["#FFFFFF", "#16171B", "#2F47D0"],
    rights: "owned",
    rightsNote: "Embargoed until 3 Mar 2025",
    credit: "Northfold Studio",
    tags: ["press", "copy", "embargo"],
    comments: [],
    versionNotes: ["Draft"],
  },
];

export type Decision = "approved" | "changes" | "pending";
export type ApprovalRequest = {
  id: string;
  assetId: string;
  requestedBy: PersonKey;
  requestedAt: string;
  due: string;
  dueState: "overdue" | "soon" | "ok";
  message: string;
  reviewers: { person: PersonKey; decision: Decision; note?: string }[];
  closed?: boolean;
};

export const initialApprovals: ApprovalRequest[] = [
  {
    id: "ap-1",
    assetId: "hal-serum",
    requestedBy: "theo",
    requestedAt: "40m ago",
    due: "Today, 18:00",
    dueState: "soon",
    message:
      "Final hero for the launch page and paid social. Shadow and sage adjusted per Daniel's notes.",
    reviewers: [
      { person: "mara", decision: "approved" },
      { person: "daniel", decision: "approved" },
      { person: "ines", decision: "pending" },
    ],
  },
  {
    id: "ap-2",
    assetId: "aur-look07",
    requestedBy: "ruth",
    requestedAt: "2h ago",
    due: "Fri 21 Feb",
    dueState: "ok",
    message: "Look 07 for the SS25 OOH run. Needs sign-off before the printer slot on Monday.",
    reviewers: [
      { person: "mara", decision: "approved" },
      { person: "daniel", decision: "pending" },
      { person: "ines", decision: "pending" },
    ],
  },
  {
    id: "ap-3",
    assetId: "aur-arco",
    requestedBy: "ruth",
    requestedAt: "5h ago",
    due: "Yesterday",
    dueState: "overdue",
    message:
      "Location pick for Look 09–11. Release expires end of April, so we need a decision this week.",
    reviewers: [
      { person: "ines", decision: "pending" },
      { person: "mara", decision: "pending" },
    ],
  },
  {
    id: "ap-4",
    assetId: "st-figs",
    requestedBy: "theo",
    requestedAt: "6h ago",
    due: "Mon 24 Feb",
    dueState: "ok",
    message: "Menu hero, simplified plate. Client wants to see it with the type lockup next.",
    reviewers: [
      { person: "ines", decision: "approved" },
      { person: "daniel", decision: "pending" },
    ],
  },
  {
    id: "ap-5",
    assetId: "hal-parfum",
    requestedBy: "theo",
    requestedAt: "Yesterday",
    due: "Tue 18 Feb",
    dueState: "ok",
    message: "Fragrance hero on travertine.",
    reviewers: [
      {
        person: "daniel",
        decision: "changes",
        note: "Shadow on the cap is too hard — soften and re-submit.",
      },
      { person: "ines", decision: "approved" },
    ],
    closed: true,
  },
  {
    id: "ap-6",
    assetId: "aur-look12",
    requestedBy: "ines",
    requestedAt: "2 days ago",
    due: "Mon 17 Feb",
    dueState: "ok",
    message: "Accessories hero.",
    reviewers: [
      { person: "mara", decision: "approved" },
      { person: "daniel", decision: "approved" },
    ],
    closed: true,
  },
];

export type PortalSection = { id: string; label: string; enabled: boolean };
export type Portal = {
  id: string;
  name: string;
  client: string;
  domain: string;
  accent: string;
  ink: string;
  paper: string;
  wordmark: string;
  cover: string;
  sections: PortalSection[];
  access: "public" | "password" | "invite";
  expires: string;
  downloads: "originals" | "web" | "none";
  watermark: boolean;
  requireEmail: boolean;
  views: number;
  downloadCount: number;
  visitors: number;
  status: "live" | "draft";
  updated: string;
};

const sections = (enabled: string[]): PortalSection[] =>
  [
    { id: "logos", label: "Logos" },
    { id: "colour", label: "Colour" },
    { id: "type", label: "Typography" },
    { id: "photography", label: "Photography" },
    { id: "guidelines", label: "Guidelines" },
  ].map((s) => ({ ...s, enabled: enabled.includes(s.id) }));

export const initialPortals: Portal[] = [
  {
    id: "halden",
    name: "Halden Brand Hub",
    client: "Halden & Co.",
    domain: "brand.halden.co",
    accent: "#B5643F",
    ink: "#23362B",
    paper: "#F7F4EE",
    wordmark: "HALDEN",
    cover: media.skincare,
    sections: sections(["logos", "colour", "type", "photography", "guidelines"]),
    access: "password",
    expires: "2025-04-30",
    downloads: "originals",
    watermark: false,
    requireEmail: true,
    views: 1842,
    downloadCount: 214,
    visitors: 31,
    status: "live",
    updated: "3 days ago",
  },
  {
    id: "aurelia",
    name: "Aurelia SS25 Press Kit",
    client: "Aurelia",
    domain: "press.aurelia.com/ss25",
    accent: "#5B5A3E",
    ink: "#1E1D19",
    paper: "#F4EFE6",
    wordmark: "Aurelia",
    cover: media.portrait,
    sections: sections(["logos", "photography", "guidelines"]),
    access: "invite",
    expires: "2025-03-31",
    downloads: "web",
    watermark: true,
    requireEmail: true,
    views: 612,
    downloadCount: 88,
    visitors: 12,
    status: "live",
    updated: "Today",
  },
  {
    id: "kinsey",
    name: "Kinsey Parke Retail Toolkit",
    client: "Kinsey Parke",
    domain: "kinseyparke.chroma.page",
    accent: "#6B2E3A",
    ink: "#2A1A1E",
    paper: "#F6F1EA",
    wordmark: "KINSEY PARKE",
    cover: media.figs,
    sections: sections(["logos", "colour", "photography"]),
    access: "public",
    expires: "",
    downloads: "web",
    watermark: false,
    requireEmail: false,
    views: 0,
    downloadCount: 0,
    visitors: 0,
    status: "draft",
    updated: "1 week ago",
  },
];

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type ProjectStatus = "briefing" | "production" | "review" | "delivered";

export const projectStatuses: { value: ProjectStatus; label: string; tone: string }[] = [
  { value: "briefing", label: "Briefing", tone: "bg-slate-3" },
  { value: "production", label: "In production", tone: "bg-cobalt" },
  { value: "review", label: "In review", tone: "bg-amber" },
  { value: "delivered", label: "Delivered", tone: "bg-moss" },
];

export type Milestone = { label: string; date: string; done: boolean };

export type Project = {
  id: string;
  name: string;
  client: string;
  collection?: CollectionId;
  portal?: string;
  status: ProjectStatus;
  due: string;
  dueState: "overdue" | "soon" | "ok";
  lead: PersonKey;
  team: PersonKey[];
  brief: string;
  milestones: Milestone[];
  cover: string;
  budget: string;
  template?: string;
};

export const projectProgress = (p: Project) =>
  p.milestones.length
    ? Math.round((p.milestones.filter((m) => m.done).length / p.milestones.length) * 100)
    : 0;

export const initialProjects: Project[] = [
  {
    id: "p-aurelia",
    name: "Aurelia SS25 Campaign",
    client: "Aurelia",
    collection: "aurelia",
    portal: "aurelia",
    status: "production",
    due: "Fri 21 Feb",
    dueState: "ok",
    lead: "ines",
    team: ["ines", "ruth", "theo", "mara"],
    brief:
      "Twelve looks across two Mediterranean locations, shot for OOH, print and paid social. Mood: linen, sage and late light. Deliver 4:5, 9:16 and 3:2 crops plus a 24-second teaser.",
    milestones: [
      { label: "Brief & moodboard", date: "13 Jan", done: true },
      { label: "Location scout", date: "22 Jan", done: true },
      { label: "Shoot — 2 days", date: "3 Feb", done: true },
      { label: "Retouch & grade", date: "14 Feb", done: false },
      { label: "OOH sign-off", date: "21 Feb", done: false },
      { label: "Press kit live", date: "3 Mar", done: false },
    ],
    cover: media.portrait,
    budget: "€48,000",
  },
  {
    id: "p-halden",
    name: "Halden Skincare Launch",
    client: "Halden & Co.",
    collection: "halden",
    portal: "halden",
    status: "review",
    due: "Today",
    dueState: "soon",
    lead: "theo",
    team: ["theo", "ines", "daniel", "mara"],
    brief:
      "Hero stills for the serum and eau de parfum relaunch, plus a refreshed brand hub for retail partners. Sage and travertine palette; every asset must match the updated guidelines.",
    milestones: [
      { label: "Identity refresh", date: "9 Dec", done: true },
      { label: "Guidelines v3", date: "15 Jan", done: true },
      { label: "Product stills", date: "6 Feb", done: true },
      { label: "Final approvals", date: "Today", done: false },
      { label: "Portal update", date: "20 Feb", done: false },
    ],
    cover: media.skincare,
    budget: "€32,500",
  },
  {
    id: "p-kinsey",
    name: "Kinsey Parke Menu Refresh",
    client: "Kinsey Parke",
    collection: "stills",
    portal: "kinsey",
    status: "production",
    due: "Mon 24 Feb",
    dueState: "ok",
    lead: "theo",
    team: ["theo", "ines"],
    brief:
      "Overhead menu photography for the spring menu and a public retail toolkit for franchise partners. Warm, generous plates with room for type.",
    milestones: [
      { label: "Shot list", date: "28 Jan", done: true },
      { label: "Shoot", date: "11 Feb", done: true },
      { label: "Selects review", date: "18 Feb", done: false },
      { label: "Type lockups", date: "21 Feb", done: false },
      { label: "Toolkit launch", date: "24 Feb", done: false },
    ],
    cover: media.figs,
    budget: "€14,200",
  },
  {
    id: "p-press",
    name: "Northfold Press Kit 2025",
    client: "Northfold",
    collection: "press",
    status: "briefing",
    due: "7 Mar",
    dueState: "ok",
    lead: "mara",
    team: ["mara", "ruth"],
    brief:
      "A single, always-current kit for press requests: studio imagery, bios, the SS25 release and approved project stills.",
    milestones: [
      { label: "Brief", date: "17 Feb", done: false },
      { label: "Image selection", date: "24 Feb", done: false },
      { label: "Copy & bios", date: "28 Feb", done: false },
      { label: "Portal live", date: "7 Mar", done: false },
    ],
    cover: media.studio,
    budget: "Internal",
  },
  {
    id: "p-quiet",
    name: "Quiet Material — R&D",
    client: "Internal",
    collection: "quiet",
    status: "delivered",
    due: "3 Feb",
    dueState: "ok",
    lead: "mara",
    team: ["mara", "ines", "ruth"],
    brief:
      "Studio research into texture, plaster and ceramic references to anchor the 2025 creative direction.",
    milestones: [
      { label: "Reference gathering", date: "13 Jan", done: true },
      { label: "Board review", date: "24 Jan", done: true },
      { label: "Direction deck", date: "3 Feb", done: true },
    ],
    cover: media.vases,
    budget: "Internal",
  },
];

/* ------------------------------------------------------------------ */
/* Templates                                                           */
/* ------------------------------------------------------------------ */

export type Template = {
  id: string;
  name: string;
  category: "Campaign" | "Brand" | "Product" | "Delivery";
  description: string;
  cover: string;
  accent: string;
  uses: number;
  durationDays: number;
  folders: string[];
  milestones: string[];
  reviewers: PersonKey[];
  portalSections: string[];
};

export const templates: Template[] = [
  {
    id: "t-campaign",
    name: "Campaign shoot",
    category: "Campaign",
    description:
      "From moodboard to OOH sign-off: locations, selects, retouch rounds and a press kit at the end.",
    cover: media.portrait,
    accent: "#2F47D0",
    uses: 42,
    durationDays: 35,
    folders: ["Brief", "Moodboard", "Locations", "Selects", "Retouch", "Finals", "Press"],
    milestones: [
      "Brief & moodboard",
      "Location scout",
      "Shoot",
      "Retouch & grade",
      "Client sign-off",
      "Press kit live",
    ],
    reviewers: ["mara", "daniel"],
    portalSections: ["Logos", "Photography", "Guidelines"],
  },
  {
    id: "t-brand",
    name: "Brand refresh",
    category: "Brand",
    description:
      "Audit, identity routes, guidelines and a brand hub that partners can pull from on day one.",
    cover: media.leaves,
    accent: "#4C6A45",
    uses: 18,
    durationDays: 60,
    folders: ["Audit", "Strategy", "Identity", "Guidelines", "Rollout"],
    milestones: ["Brand audit", "Workshops", "Identity routes", "Guidelines", "Brand hub live"],
    reviewers: ["mara", "daniel"],
    portalSections: ["Logos", "Colour", "Typography", "Guidelines"],
  },
  {
    id: "t-product",
    name: "Product launch stills",
    category: "Product",
    description: "Shot list to e-commerce crops, with a retouch loop and approvals per SKU.",
    cover: media.perfume,
    accent: "#B88324",
    uses: 27,
    durationDays: 21,
    folders: ["Shot list", "RAW", "Selects", "Retouched", "E-com crops"],
    milestones: ["Shot list", "Shoot", "Selects review", "Retouch", "E-com delivery"],
    reviewers: ["daniel"],
    portalSections: ["Photography"],
  },
  {
    id: "t-press",
    name: "Press kit & portal",
    category: "Delivery",
    description: "Release copy, approved imagery and bios published to an expiring press portal.",
    cover: media.studio,
    accent: "#6C6B67",
    uses: 31,
    durationDays: 14,
    folders: ["Release", "Imagery", "Logos", "Bios"],
    milestones: ["Draft release", "Image selection", "Legal check", "Portal live"],
    reviewers: ["mara"],
    portalSections: ["Logos", "Photography", "Guidelines"],
  },
  {
    id: "t-delivery",
    name: "Client delivery",
    category: "Delivery",
    description: "A tidy hand-off: final QA, client review and a branded portal with originals.",
    cover: media.figs,
    accent: "#6B2E3A",
    uses: 56,
    durationDays: 7,
    folders: ["Finals", "Alternates", "Licences"],
    milestones: ["Final QA", "Client review", "Portal hand-off"],
    reviewers: ["mara"],
    portalSections: ["Photography"],
  },
  {
    id: "t-lookbook",
    name: "Lookbook & print",
    category: "Campaign",
    description: "Layout rounds, colour proofs and printer-ready exports for seasonal lookbooks.",
    cover: media.handbag,
    accent: "#CC6A4B",
    uses: 12,
    durationDays: 28,
    folders: ["Selects", "Layouts", "Proofs", "Print-ready"],
    milestones: ["Edit selects", "First layout", "Colour proofs", "Printer hand-off"],
    reviewers: ["mara", "daniel"],
    portalSections: ["Photography"],
  },
];

/* ------------------------------------------------------------------ */
/* Moodboards                                                          */
/* ------------------------------------------------------------------ */

export type BoardItem = {
  id: string;
  kind: "asset" | "note";
  assetId?: string;
  text?: string;
  x: number;
  y: number;
  w: number;
  tone?: "sand" | "sage" | "clay" | "cobalt";
};

export const noteTones: Record<NonNullable<BoardItem["tone"]>, { bg: string; fg: string }> = {
  sand: { bg: "#F3E9C9", fg: "#4B3B14" },
  sage: { bg: "#E2E9DA", fg: "#2E3F2A" },
  clay: { bg: "#F6E4DC", fg: "#5A2A1A" },
  cobalt: { bg: "#E5E8FA", fg: "#1B2A80" },
};

export const initialBoards: Record<string, BoardItem[]> = {
  quiet: [
    { id: "b1", kind: "asset", assetId: "q-vessels", x: 48, y: 48, w: 210 },
    { id: "b2", kind: "asset", assetId: "q-material", x: 290, y: 70, w: 300 },
    {
      id: "b3",
      kind: "note",
      text: "Tactile, sun-washed, a little unpolished.",
      x: 300,
      y: 340,
      w: 200,
      tone: "sand",
    },
    { id: "b4", kind: "asset", assetId: "q-pampas", x: 630, y: 40, w: 200 },
    { id: "b5", kind: "asset", assetId: "q-fern", x: 540, y: 330, w: 220 },
    {
      id: "b6",
      kind: "note",
      text: "Pull the clay tone into the packaging shoot — Ruth",
      x: 60,
      y: 360,
      w: 190,
      tone: "clay",
    },
  ],
};

export const formatSize = (mb: number) =>
  mb >= 1000
    ? `${(mb / 1000).toFixed(1)} GB`
    : mb >= 1
      ? `${mb.toFixed(1)} MB`
      : `${Math.round(mb * 1000)} KB`;

export const kindLabel: Record<AssetKind, string> = {
  image: "Image",
  video: "Video",
  document: "Document",
  brand: "Brand asset",
};

export const rightsLabel: Record<Rights, string> = {
  owned: "Owned",
  licensed: "Licensed",
  expiring: "Expiring soon",
};
