import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { media, type PersonKey } from "@/data/media";
import {
  ME,
  initialApprovals,
  initialAssets,
  initialBoards,
  initialCollections,
  initialPortals,
  initialProjects,
  templates,
  type ApprovalRequest,
  type Asset,
  type BoardItem,
  type Collection,
  type ColourFamily,
  type Portal,
  type Project,
} from "./data";

export type Toast = {
  id: number;
  title: string;
  body?: string;
  tone?: "default" | "success" | "warning";
};

type Store = {
  assets: Asset[];
  approvals: ApprovalRequest[];
  portals: Portal[];
  collections: Collection[];
  projects: Project[];
  boards: Record<string, BoardItem[]>;
  toasts: Toast[];
  getAsset: (id: string) => Asset | undefined;
  getCollection: (id: string) => Collection | undefined;
  toggleFavourite: (id: string) => void;
  addTag: (id: string, tag: string) => void;
  removeTag: (id: string, tag: string) => void;
  addComment: (id: string, text: string, pin?: { x: number; y: number }) => void;
  toggleResolved: (assetId: string, commentId: string) => void;
  requestApproval: (assetIds: string[]) => void;
  decide: (requestId: string, decision: "approved" | "changes", note?: string) => void;
  updatePortal: (id: string, patch: Partial<Portal>) => void;
  createPortal: (name: string, client: string) => string;
  createCollection: (c: Omit<Collection, "id">) => string;
  moveAssets: (ids: string[], collection: string) => void;
  uploadFiles: (files: File[], collection: string) => number;
  addVersion: (assetId: string, file: File) => void;
  createProject: (templateId: string, name: string, client: string) => string;
  updateProject: (id: string, patch: Partial<Project>) => void;
  toggleMilestone: (id: string, index: number) => void;
  setBoard: (collectionId: string, items: BoardItem[]) => void;
  copyLink: (path: string, title?: string) => void;
  download: (asset: Asset, version?: number) => void;
  resetDemo: () => void;
  notify: (t: Omit<Toast, "id">) => void;
  dismiss: (id: number) => void;
  pendingForMe: number;
};

const StoreContext = createContext<Store | null>(null);

/* ---------------- persistence ---------------- */

// Each deploy gets a fresh key, so stale image URLs from an older build never load.
const STORAGE_KEY = `chroma-demo:${__BUILD_ID__}`;

type Saved = {
  assets: Asset[];
  approvals: ApprovalRequest[];
  portals: Portal[];
  collections: Collection[];
  projects: Project[];
  boards: Record<string, BoardItem[]>;
};

// Built-in photos can be inlined as large data URLs; store a short token for them instead.
const mediaEntries = Object.entries(media) as [string, string][];
const toToken = new Map(mediaEntries.map(([k, v]) => [v, `@media/${k}`]));
const fromToken = new Map(mediaEntries.map(([k, v]) => [`@media/${k}`, v]));

function load(): Partial<Saved> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const data = JSON.parse(raw, (_k, v) =>
      typeof v === "string" && fromToken.has(v) ? fromToken.get(v) : v,
    ) as Partial<Saved>;
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

function save(data: Saved) {
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(data, (_k, v) =>
        typeof v === "string" && toToken.has(v) ? toToken.get(v) : v,
      ),
    );
  } catch {
    /* private mode or quota — the demo still works in memory */
  }
}

function clearSaved() {
  try {
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith("chroma-demo:"))
      .forEach((k) => window.localStorage.removeItem(k));
  } catch {
    /* ignore */
  }
}

/* ---------------- helpers ---------------- */

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 28) || "item";

const uid = (prefix: string) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

const isArr = <T,>(v: unknown): v is T[] => Array.isArray(v);

function dueLabel(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

/** Downscales an image file to a JPEG data URL so uploads survive a reload. */
function toDataUrl(file: File, max = 1600): Promise<{ src: string; w: number; h: number }> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.round(img.naturalWidth * scale);
      const h = Math.round(img.naturalHeight * scale);
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx?.drawImage(img, 0, 0, w, h);
      let src = url;
      try {
        src = canvas.toDataURL("image/jpeg", 0.82);
        URL.revokeObjectURL(url);
      } catch {
        /* keep the object URL */
      }
      resolve({ src, w: img.naturalWidth, h: img.naturalHeight });
    };
    img.onerror = () => resolve({ src: url, w: 4, h: 3 });
    img.src = url;
  });
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const saved = useRef(load()).current;
  const [assets, setAssets] = useState<Asset[]>(
    isArr<Asset>(saved.assets) ? saved.assets : initialAssets,
  );
  const [approvals, setApprovals] = useState<ApprovalRequest[]>(
    isArr<ApprovalRequest>(saved.approvals) ? saved.approvals : initialApprovals,
  );
  const [portals, setPortals] = useState<Portal[]>(
    isArr<Portal>(saved.portals) ? saved.portals : initialPortals,
  );
  const [collections, setCollections] = useState<Collection[]>(
    isArr<Collection>(saved.collections) ? saved.collections : initialCollections,
  );
  const [projects, setProjects] = useState<Project[]>(
    isArr<Project>(saved.projects) ? saved.projects : initialProjects,
  );
  const [boards, setBoards] = useState<Record<string, BoardItem[]>>(
    saved.boards && typeof saved.boards === "object" ? saved.boards : initialBoards,
  );
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastId = useRef(0);

  // Persist the whole workspace so the demo remembers what visitors did.
  useEffect(() => {
    const t = window.setTimeout(() => {
      const kept = assets;
      const ids = new Set(kept.map((a) => a.id));
      save({
        assets: kept,
        approvals: approvals.filter((r) => ids.has(r.assetId)),
        portals,
        collections,
        projects,
        boards: Object.fromEntries(
          Object.entries(boards).map(([k, items]) => [
            k,
            items.filter((i) => i.kind === "note" || (i.assetId && ids.has(i.assetId))),
          ]),
        ),
      });
    }, 250);
    return () => window.clearTimeout(t);
  }, [assets, approvals, portals, collections, projects, boards]);

  const dismiss = useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const notify = useCallback(
    (t: Omit<Toast, "id">) => {
      const id = ++toastId.current;
      setToasts((list) => [...list.slice(-2), { ...t, id }]);
      window.setTimeout(() => dismiss(id), 4200);
    },
    [dismiss],
  );

  const patchAsset = useCallback((id: string, fn: (a: Asset) => Asset) => {
    setAssets((list) => list.map((a) => (a.id === id ? fn(a) : a)));
  }, []);

  const value = useMemo<Store>(() => {
    const getAsset = (id: string) => assets.find((a) => a.id === id);
    const getCollection = (id: string) => collections.find((c) => c.id === id);

    return {
      assets,
      approvals: approvals.filter((r) => assets.some((a) => a.id === r.assetId)),
      portals,
      collections,
      projects,
      boards,
      toasts,
      getAsset,
      getCollection,
      notify,
      dismiss,
      pendingForMe: approvals.filter(
        (r) =>
          !r.closed &&
          assets.some((a) => a.id === r.assetId) &&
          r.reviewers.some((v) => v.person === ME && v.decision === "pending"),
      ).length,
      toggleFavourite: (id) => patchAsset(id, (a) => ({ ...a, favourite: !a.favourite })),
      addTag: (id, tag) => {
        const clean = tag.trim().toLowerCase().replace(/^#/, "");
        if (!clean) return;
        patchAsset(id, (a) => (a.tags.includes(clean) ? a : { ...a, tags: [...a.tags, clean] }));
      },
      removeTag: (id, tag) =>
        patchAsset(id, (a) => ({ ...a, tags: a.tags.filter((t) => t !== tag) })),
      addComment: (id, text, pin) => {
        if (!text.trim()) return;
        patchAsset(id, (a) => ({
          ...a,
          comments: [
            ...a.comments,
            {
              id: `c${Date.now()}`,
              by: ME,
              text: text.trim(),
              when: "Just now",
              version: a.version,
              pin,
            },
          ],
        }));
      },
      toggleResolved: (assetId, commentId) =>
        patchAsset(assetId, (a) => ({
          ...a,
          comments: a.comments.map((c) =>
            c.id === commentId ? { ...c, resolved: !c.resolved } : c,
          ),
        })),
      requestApproval: (ids) => {
        const fresh = ids.filter((id) => !approvals.some((r) => r.assetId === id && !r.closed));
        if (!fresh.length) {
          notify({ title: "Already in review", body: "Those assets have open approval requests." });
          return;
        }
        const reviewers: PersonKey[] = ["mara", "daniel"];
        setApprovals((list) => [
          ...fresh.map((assetId, i) => ({
            id: `ap-${Date.now()}-${i}`,
            assetId,
            requestedBy: ME,
            requestedAt: "Just now",
            due: "In 3 days",
            dueState: "ok" as const,
            message: "Ready for review.",
            reviewers: reviewers.map((person) => ({ person, decision: "pending" as const })),
          })),
          ...list,
        ]);
        setAssets((list) =>
          list.map((a) => (fresh.includes(a.id) ? { ...a, status: "review" } : a)),
        );
        notify({
          title: `Approval requested for ${fresh.length} ${fresh.length === 1 ? "asset" : "assets"}`,
          body: "Mara and Daniel have been notified.",
          tone: "success",
        });
      },
      decide: (requestId, decision, note) => {
        const req = approvals.find((r) => r.id === requestId);
        if (!req) return;
        const reviewers = req.reviewers.map((v) =>
          v.person === ME ? { ...v, decision, note } : v,
        );
        const allApproved = reviewers.every((v) => v.decision === "approved");
        const closed = decision === "changes" || allApproved;
        setApprovals((list) =>
          list.map((r) => (r.id === requestId ? { ...r, reviewers, closed } : r)),
        );
        if (closed) {
          patchAsset(req.assetId, (a) => ({
            ...a,
            status: decision === "changes" ? "changes" : "approved",
          }));
        }
        const asset = getAsset(req.assetId);
        if (note && asset) {
          patchAsset(req.assetId, (a) => ({
            ...a,
            comments: [
              ...a.comments,
              { id: `c${Date.now()}`, by: ME, text: note, when: "Just now", version: a.version },
            ],
          }));
        }
        notify(
          decision === "approved"
            ? {
                title: allApproved ? `${asset?.name} approved` : "Your approval was recorded",
                body: allApproved
                  ? "All reviewers signed off. The asset is now marked Approved."
                  : `Waiting on ${reviewers.filter((v) => v.decision === "pending").length} more reviewer(s).`,
                tone: "success",
              }
            : {
                title: "Changes requested",
                body: `${asset?.name} was sent back with your note.`,
                tone: "warning",
              },
        );
      },
      updatePortal: (id, patch) =>
        setPortals((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p))),

      createPortal: (name, client) => {
        const id = uid("portal");
        const who = client.trim() || "Northfold";
        setPortals((list) => [
          ...list,
          {
            id,
            name,
            client: who,
            domain: `${slug(who)}.chroma.page`,
            accent: "#2F47D0",
            ink: "#16171B",
            paper: "#F5F2EC",
            wordmark: who.toUpperCase(),
            cover: media.vases,
            sections: [
              { id: "logos", label: "Logos", enabled: true },
              { id: "colour", label: "Colour", enabled: true },
              { id: "type", label: "Typography", enabled: false },
              { id: "photography", label: "Photography", enabled: true },
              { id: "guidelines", label: "Guidelines", enabled: false },
            ],
            access: "invite",
            expires: "",
            downloads: "web",
            watermark: true,
            requireEmail: true,
            views: 0,
            downloadCount: 0,
            visitors: 0,
            status: "draft",
            updated: "Just now",
          },
        ]);
        notify({ title: "Draft portal created", body: "Style it, then publish when it's ready." });
        return id;
      },
      createCollection: (c) => {
        let id = slug(c.name);
        if (collections.some((x) => x.id === id)) id = `${id}-${collections.length + 1}`;
        setCollections((list) => [...list, { ...c, id }]);
        notify({ title: "Collection created", body: c.name, tone: "success" });
        return id;
      },
      moveAssets: (ids, collection) => {
        setAssets((list) => list.map((a) => (ids.includes(a.id) ? { ...a, collection } : a)));
        const col = getCollection(collection);
        notify({
          title: `Moved ${ids.length} ${ids.length === 1 ? "asset" : "assets"}`,
          body: `Now in ${col?.name ?? "collection"}.`,
          tone: "success",
        });
      },
      uploadFiles: (files, collection) => {
        const images = files.filter((f) => f.type.startsWith("image/"));
        if (!images.length) {
          notify({
            title: "Nothing to upload",
            body: "Choose JPG, PNG, WebP or GIF images for this demo.",
            tone: "warning",
          });
          return 0;
        }
        images.forEach(async (file, i) => {
          const { src, w, h } = await toDataUrl(file);
          const ext = (file.name.split(".").pop() ?? "img").toUpperCase().slice(0, 4);
          const asset: Asset = {
            id: uid("up"),
            name: file.name.replace(/\.[^.]+$/, ""),
            ext,
            kind: "image",
            collection,
            src,
            aspect: Math.min(2, Math.max(0.5, w / h)),
            status: "draft",
            version: 1,
            owner: ME,
            updated: "Just now",
            updatedAt: 200 + i,
            sizeMb: file.size / 1_000_000,
            dims: `${w} × ${h}`,
            colour: "neutral" as ColourFamily,
            palette: ["#E8E1D3", "#CFC6B4", "#A99C84", "#5B5A3E", "#2A2620"],
            rights: "owned",
            rightsNote: "Uploaded by you · internal until reviewed",
            credit: "Inès Moreau",
            tags: ["upload"],
            comments: [],
            versionNotes: ["Original upload"],
            uploaded: true,
          };
          setAssets((list) => [asset, ...list]);
        });
        notify({
          title: `Uploaded ${images.length} ${images.length === 1 ? "file" : "files"}`,
          body: "Added as drafts. They stay in this browser until you reset the demo.",
          tone: "success",
        });
        return images.length;
      },
      addVersion: async (assetId, file) => {
        if (!file.type.startsWith("image/")) {
          notify({ title: "Choose an image", body: "Versions in this demo must be images.", tone: "warning" });
          return;
        }
        const { src, w, h } = await toDataUrl(file);
        let next = 0;
        patchAsset(assetId, (a) => {
          next = a.version + 1;
          return {
            ...a,
            src,
            visual: undefined,
            kind: a.kind === "video" ? "image" : a.kind,
            version: a.version + 1,
            versionNotes: [...a.versionNotes, `Uploaded ${file.name}`],
            dims: `${w} × ${h}`,
            aspect: Math.min(2, Math.max(0.5, w / h)),
            updated: "Just now",
            updatedAt: 300,
            sizeMb: file.size / 1_000_000,
          };
        });
        notify({
          title: `New version uploaded`,
          body: `Stacked on top of the previous one${next ? ` as v${next}` : ""}. Comments carry over.`,
          tone: "success",
        });
      },
      createProject: (templateId, name, client) => {
        const t = templates.find((x) => x.id === templateId) ?? templates[0];
        const id = uid("p");
        const colId = slug(name) + "-" + id.slice(-4);
        setCollections((list) => [
          ...list,
          {
            id: colId,
            name,
            client: client || "Internal",
            colour: t.accent,
            description: `Created from the ${t.name} template.`,
          },
        ]);
        const step = Math.max(1, Math.round(t.durationDays / t.milestones.length));
        setProjects((list) => [
          {
            id,
            name,
            client: client || "Internal",
            collection: colId,
            status: "briefing",
            due: dueLabel(t.durationDays),
            dueState: "ok",
            lead: ME,
            team: [ME, ...t.reviewers.filter((r) => r !== ME)],
            brief: `${t.description} Folders: ${t.folders.join(", ")}.`,
            milestones: t.milestones.map((label, i) => ({
              label,
              date: dueLabel(step * (i + 1)),
              done: false,
            })),
            cover: t.cover,
            budget: "To be set",
            template: t.id,
          },
          ...list,
        ]);
        notify({
          title: `${name} is ready`,
          body: `${t.milestones.length} milestones and a ${t.folders.length}-folder collection were set up.`,
          tone: "success",
        });
        return id;
      },
      updateProject: (id, patch) =>
        setProjects((list) => list.map((p) => (p.id === id ? { ...p, ...patch } : p))),
      toggleMilestone: (id, index) =>
        setProjects((list) =>
          list.map((p) => {
            if (p.id !== id) return p;
            const milestones = p.milestones.map((m, i) =>
              i === index ? { ...m, done: !m.done } : m,
            );
            const allDone = milestones.every((m) => m.done);
            return {
              ...p,
              milestones,
              status: allDone ? "delivered" : p.status === "delivered" ? "review" : p.status,
            };
          }),
        ),
      setBoard: (collectionId, items) => setBoards((b) => ({ ...b, [collectionId]: items })),

      copyLink: (path, title = "Link copied") => {
        const url = path.startsWith("http")
          ? path
          : `${window.location.origin}${__APP_BASE__.replace(/\/$/, "")}${path}`;
        try {
          void navigator.clipboard?.writeText(url);
        } catch {
          /* clipboard can be unavailable in some frames */
        }
        notify({ title, body: url, tone: "success" });
      },
      download: (asset, version) => {
        if (asset.src) {
          const a = document.createElement("a");
          a.href = asset.src;
          a.download = `${asset.name}${version && version !== asset.version ? `_v${version}` : ""}.jpg`;
          document.body.appendChild(a);
          a.click();
          a.remove();
          notify({ title: "Download started", body: `${asset.name} · preview JPG` });
        } else {
          notify({
            title: "Preparing download",
            body: `${asset.name}.${asset.ext.toLowerCase()} will be emailed as a secure link.`,
          });
        }
      },
      resetDemo: () => {
        clearSaved();
        setAssets(initialAssets);
        setApprovals(initialApprovals);
        setPortals(initialPortals);
        setCollections(initialCollections);
        setProjects(initialProjects);
        setBoards(initialBoards);
        notify({ title: "Demo data reset", body: "Everything is back to its starting state." });
      },
    };
  }, [
    assets,
    approvals,
    portals,
    collections,
    projects,
    boards,
    toasts,
    notify,
    dismiss,
    patchAsset,
  ]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
