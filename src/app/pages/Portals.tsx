import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowLeft,
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  Eye,
  Globe2,
  Lock,
  Mail,
  Monitor,
  Plus,
  RefreshCw,
  Smartphone,
  Users,
} from "lucide-react";
import Modal, { FieldLabel, inputClass } from "@/components/ui/Modal";
import { media } from "@/data/media";
import { type Portal } from "../data";
import { useStore } from "../store";
import { AppButton, IconButton, Segmented, Toggle } from "../ui";

const accents = ["#B5643F", "#5B5A3E", "#6B2E3A", "#2F47D0", "#23362B", "#C99232"];
const covers = [media.skincare, media.portrait, media.figs, media.arch, media.vases];

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <div className="min-w-0">
        <div className="text-[12.5px] font-medium text-ink">{label}</div>
        {hint && <div className="mt-0.5 text-[11.5px] leading-snug text-mute">{hint}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-b border-line px-5 py-5 last:border-0">
      <h3 className="mb-2 font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
        {title}
      </h3>
      {children}
    </section>
  );
}

function Preview({ p, device }: { p: Portal; device: "desktop" | "mobile" }) {
  const { assets } = useStore();
  const enabled = p.sections.filter((s) => s.enabled);
  const photos = assets.filter((a) => a.src && a.kind === "image" && !a.uploaded).slice(0, 6);
  const dl =
    p.downloads === "originals"
      ? "Download original"
      : p.downloads === "web"
        ? "Download for web"
        : "View only";
  const narrow = device === "mobile";

  return (
    <div className="overflow-hidden" style={{ background: p.paper, color: p.ink }}>
      {/* Portal nav */}
      <div
        className="flex items-center gap-4 border-b px-5 py-3"
        style={{ borderColor: `${p.ink}14` }}
      >
        <span className="font-display text-[14px] font-semibold tracking-[0.14em]">
          {p.wordmark}
        </span>
        {!narrow && (
          <nav className="flex min-w-0 gap-3.5 overflow-hidden text-[11.5px] whitespace-nowrap opacity-70">
            {enabled.map((s) => (
              <span key={s.id}>{s.label}</span>
            ))}
          </nav>
        )}
        {p.access !== "public" && (
          <span
            className="ml-auto flex shrink-0 items-center gap-1 text-[10px] opacity-55"
            title="Protected portal"
          >
            <Lock className="size-3" />
          </span>
        )}
      </div>

      {/* Hero */}
      <div className={`grid gap-5 px-5 py-6 ${narrow ? "" : "grid-cols-[1fr_1.1fr] items-center"}`}>
        <div>
          <div className="font-mono text-[9.5px] tracking-[0.14em] uppercase opacity-60">
            {p.client}
          </div>
          <h4 className="mt-2 font-display text-[26px] leading-[1.05] font-medium tracking-[-0.02em]">
            {p.name.replace(p.client, "").trim() || "Brand Hub"}
          </h4>
          <p className="mt-2 text-[11.5px] leading-[1.55] opacity-70">
            Approved assets for partners, press and agencies. Always the latest version.
          </p>
          <span
            className="mt-4 inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[11px] font-medium text-white"
            style={{ background: p.accent }}
          >
            <Download className="size-3" />{" "}
            {p.downloads === "none" ? "Browse assets" : "Download full kit"}
          </span>
        </div>
        <div className="relative overflow-hidden rounded-lg" style={{ aspectRatio: "4 / 3" }}>
          <img src={p.cover} alt="" className="size-full object-cover" />
          {p.watermark && <Watermark />}
        </div>
      </div>

      {enabled.length === 0 && (
        <div
          className="mx-5 mb-6 rounded-lg border border-dashed p-6 text-center text-[12px] opacity-60"
          style={{ borderColor: `${p.ink}40` }}
        >
          Turn on at least one section to publish this portal.
        </div>
      )}

      <div className="space-y-6 px-5 pb-5">
        {enabled.map((s) => (
          <div key={s.id}>
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[12.5px] font-semibold">{s.label}</span>
              {s.id !== "guidelines" && <span className="text-[10.5px] opacity-55">{dl}</span>}
            </div>
            {s.id === "logos" && (
              <div className={`grid gap-2 ${narrow ? "grid-cols-2" : "grid-cols-3"}`}>
                {[
                  [p.ink, p.paper],
                  [p.paper, p.ink],
                  [p.accent, "#FFFFFF"],
                ].map(([bg, fg], i) => (
                  <div
                    key={i}
                    className="flex h-16 items-center justify-center rounded-md px-2 text-center font-display text-[12px] font-semibold tracking-[0.12em]"
                    style={{ background: bg, color: fg, boxShadow: `inset 0 0 0 1px ${p.ink}14` }}
                  >
                    {p.wordmark}
                  </div>
                ))}
              </div>
            )}
            {s.id === "colour" && (
              <div
                className="flex h-12 overflow-hidden rounded-md"
                style={{ boxShadow: `inset 0 0 0 1px ${p.ink}14` }}
              >
                {[p.ink, p.paper, p.accent, "#9DAA94", "#D9CFC0"].map((c) => (
                  <span
                    key={c}
                    className="flex flex-1 items-end p-1.5 font-mono text-[8.5px]"
                    style={{
                      background: c,
                      color: c === p.paper || c === "#D9CFC0" ? p.ink : "#fff",
                    }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            )}
            {s.id === "type" && (
              <div
                className="flex items-baseline gap-4 rounded-md bg-white/60 p-3"
                style={{ boxShadow: `inset 0 0 0 1px ${p.ink}14` }}
              >
                <span className="font-display text-[34px] leading-none font-medium">Aa</span>
                <span className="text-[11px] opacity-70">
                  Display — Grotesk Medium
                  <br />
                  Text — Grotesk Regular
                </span>
              </div>
            )}
            {s.id === "photography" && (
              <div className={`grid gap-2 ${narrow ? "grid-cols-2" : "grid-cols-3"}`}>
                {photos.slice(0, narrow ? 4 : 6).map((a) => (
                  <div key={a.id} className="relative aspect-square overflow-hidden rounded-md">
                    <img src={a.src} alt="" className="size-full object-cover" />
                    {p.watermark && <Watermark small />}
                  </div>
                ))}
              </div>
            )}
            {s.id === "guidelines" && (
              <div
                className="flex items-center gap-3 rounded-md bg-white/70 p-3"
                style={{ boxShadow: `inset 0 0 0 1px ${p.ink}14` }}
              >
                <span
                  className="flex h-9 w-7 items-center justify-center rounded-[3px] font-mono text-[8px] text-white"
                  style={{ background: p.ink }}
                >
                  PDF
                </span>
                <div className="flex-1">
                  <div className="text-[11.5px] font-medium">Brand Guidelines 2025</div>
                  <div className="text-[10.5px] opacity-60">48 pages · Updated 3 days ago</div>
                </div>
                <Download className="size-3.5 opacity-60" />
              </div>
            )}
          </div>
        ))}
      </div>
      <div
        className="flex items-center justify-between border-t px-5 py-3 text-[10px] opacity-50"
        style={{ borderColor: `${p.ink}14` }}
      >
        <span>© {p.client}</span>
        <span>Shared securely via CHROMA</span>
      </div>
    </div>
  );
}

function Watermark({ small = false }: { small?: boolean }) {
  return (
    <span className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
      <span
        className={`-rotate-[24deg] font-display font-semibold tracking-[0.2em] whitespace-nowrap text-white/45 ${small ? "text-[9px]" : "text-[15px]"}`}
      >
        PREVIEW · PREVIEW · PREVIEW
      </span>
    </span>
  );
}

function NewPortalDialog({
  open,
  onClose,
  onCreated,
}: {
  open: boolean;
  onClose: () => void;
  onCreated: (id: string) => void;
}) {
  const { createPortal } = useStore();
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const [tried, setTried] = useState(false);
  const close = () => {
    setName("");
    setClient("");
    setTried(false);
    onClose();
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!name.trim()) return;
    const id = createPortal(name.trim(), client.trim());
    close();
    onCreated(id);
  };
  return (
    <Modal
      open={open}
      onClose={close}
      title="New shared portal"
      description="A branded page for partners, press or a client hand-off. It starts as a private draft."
      footer={
        <>
          <AppButton variant="ghost" onClick={close}>
            Cancel
          </AppButton>
          <AppButton variant="primary" type="submit" form="new-portal">
            Create draft
          </AppButton>
        </>
      }
    >
      <form id="new-portal" onSubmit={submit} noValidate className="space-y-4">
        <div>
          <FieldLabel htmlFor="portal-name">Portal name</FieldLabel>
          <input
            id="portal-name"
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={tried && !name.trim()}
            placeholder="e.g. Orrery Press Room"
            className={inputClass}
          />
          {tried && !name.trim() && (
            <p className="mt-1.5 text-[12px] text-clay">Name the portal to continue.</p>
          )}
        </div>
        <div>
          <FieldLabel htmlFor="portal-client">Client or brand</FieldLabel>
          <input
            id="portal-client"
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="Orrery"
            className={inputClass}
          />
        </div>
      </form>
    </Modal>
  );
}

export default function Portals() {
  const { portals, updatePortal, notify, copyLink } = useStore();
  const [activeId, setActiveId] = useState(portals[0].id);
  const saved = portals.find((p) => p.id === activeId) ?? portals[0];
  const [draft, setDraft] = useState<Portal>(saved);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [mobileEditor, setMobileEditor] = useState(false);
  const [creating, setCreating] = useState(false);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => setDraft(saved), [activeId, saved.id]);

  const dirty = useMemo(() => JSON.stringify(draft) !== JSON.stringify(saved), [draft, saved]);
  const set = (patch: Partial<Portal>) => setDraft((d) => ({ ...d, ...patch }));
  const moveSection = (i: number, dir: -1 | 1) => {
    const next = [...draft.sections];
    const j = i + dir;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    set({ sections: next });
  };

  const publish = () => {
    const next: Portal = { ...draft, status: "live", updated: "Just now" };
    updatePortal(draft.id, next);
    setDraft(next);
    notify({
      title: draft.status === "live" ? "Changes published" : `${draft.name} is live`,
      body: `Visitors to ${draft.domain} now see the latest version.`,
      tone: "success",
    });
  };

  return (
    <div className="flex h-full">
      {/* Portal list */}
      <aside
        className={`w-full shrink-0 flex-col border-line bg-paper-2/40 md:flex md:w-[280px] md:border-r ${mobileEditor ? "hidden" : "flex"}`}
      >
        <div className="flex items-center justify-between px-5 pt-6 pb-4">
          <div>
            <h1 className="font-display text-[22px] font-medium tracking-[-0.02em]">
              Shared Portals
            </h1>
            <p className="mt-0.5 text-[12px] text-mute">
              {portals.filter((p) => p.status === "live").length} live ·{" "}
              {portals.reduce((n, p) => n + p.downloadCount, 0)} downloads this month
            </p>
          </div>
          <IconButton
            label="New portal"
            className="bg-surface ring-1 ring-line"
            onClick={() => setCreating(true)}
          >
            <Plus className="size-4" />
          </IconButton>
        </div>
        <ul className="min-h-0 flex-1 space-y-2 overflow-y-auto px-3 pb-4">
          {portals.map((p) => {
            const on = p.id === activeId;
            return (
              <li key={p.id}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveId(p.id);
                    setMobileEditor(true);
                  }}
                  aria-current={on}
                  className={`w-full cursor-pointer overflow-hidden rounded-xl text-left transition-all ${on ? "bg-surface shadow-card ring-1 ring-cobalt/35" : "bg-surface/60 ring-1 ring-line hover:bg-surface"}`}
                >
                  <div className="relative h-20">
                    <img src={p.cover} alt="" className="size-full object-cover" />
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
                    <span
                      className={`absolute top-2 right-2 rounded-full px-2 py-0.5 text-[10.5px] font-medium ${p.status === "live" ? "bg-moss-soft text-moss" : "bg-surface text-mute"}`}
                    >
                      {p.status === "live" ? "● Live" : "Draft"}
                    </span>
                    <span className="absolute bottom-2 left-3 font-display text-[12px] font-semibold tracking-[0.12em] text-white">
                      {p.wordmark}
                    </span>
                  </div>
                  <div className="p-3">
                    <div className="text-[13px] font-medium">{p.name}</div>
                    <div className="mt-0.5 truncate font-mono text-[10.5px] text-faint">
                      {p.domain}
                    </div>
                    <div className="mt-2.5 flex gap-4 text-[11px] text-mute">
                      <span className="flex items-center gap-1">
                        <Eye className="size-3" /> {p.views.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Download className="size-3" /> {p.downloadCount}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="size-3" /> {p.visitors}
                      </span>
                    </div>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Editor */}
      <div className={`min-w-0 flex-1 flex-col md:flex ${mobileEditor ? "flex" : "hidden"}`}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b border-line px-4 py-3 md:px-6">
          <button
            type="button"
            aria-label="Back to portals"
            onClick={() => setMobileEditor(false)}
            className="-ml-1 flex cursor-pointer items-center gap-1 text-[12.5px] text-mute hover:text-ink md:hidden"
          >
            <ArrowLeft className="size-4" />
          </button>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="truncate text-[15px] font-semibold">{draft.name}</h2>
              {dirty && (
                <span className="rounded-full bg-amber-soft px-2 py-0.5 text-[10.5px] font-medium text-amber">
                  Unpublished changes
                </span>
              )}
            </div>
            <div className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-faint">
              <Globe2 className="size-3" /> {draft.domain} · updated {saved.updated}
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <AppButton
              size="sm"
              variant="ghost"
              onClick={() => copyLink(`https://${draft.domain}`, "Portal link copied")}
            >
              <Copy className="size-3.5" /> <span className="hidden sm:inline">Copy link</span>
            </AppButton>
            {dirty && (
              <AppButton size="sm" onClick={() => setDraft(saved)}>
                Discard
              </AppButton>
            )}
            <AppButton
              size="sm"
              variant="accent"
              disabled={(!dirty && saved.status === "live") || !draft.sections.some((s) => s.enabled)}
              onClick={publish}
            >
              {saved.status === "live" ? "Publish changes" : "Publish portal"}
            </AppButton>
          </div>
        </div>

        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto xl:grid-cols-[360px_1fr] xl:overflow-hidden">
          {/* Settings */}
          <div className="border-line bg-surface xl:overflow-y-auto xl:border-r">
            <Group title="Branding">
              <div className="py-2">
                <div className="text-[12.5px] font-medium">Accent colour</div>
                <div className="mt-2.5 flex gap-2">
                  {accents.map((c) => (
                    <button
                      key={c}
                      type="button"
                      aria-label={`Accent ${c}`}
                      aria-pressed={draft.accent === c}
                      onClick={() => set({ accent: c })}
                      className={`size-7 cursor-pointer rounded-full transition-transform hover:scale-110 ${draft.accent === c ? "ring-2 ring-ink ring-offset-2 ring-offset-surface" : ""}`}
                      style={{ background: c }}
                    />
                  ))}
                </div>
              </div>
              <div className="py-2">
                <div className="text-[12.5px] font-medium">Cover image</div>
                <div className="mt-2.5 grid grid-cols-5 gap-1.5">
                  {covers.map((src) => (
                    <button
                      key={src}
                      type="button"
                      aria-label="Use as cover"
                      aria-pressed={draft.cover === src}
                      onClick={() => set({ cover: src })}
                      className={`aspect-square cursor-pointer overflow-hidden rounded-lg ${draft.cover === src ? "ring-2 ring-cobalt ring-offset-2 ring-offset-surface" : "ring-1 ring-ink/10 hover:ring-ink/30"}`}
                    >
                      <img src={src} alt="" className="size-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </Group>

            <Group title="Sections">
              <ul className="space-y-1.5 py-1">
                {draft.sections.map((s, i) => (
                  <li
                    key={s.id}
                    className={`flex items-center gap-2 rounded-lg py-1.5 pr-2 pl-1 ring-1 ring-line ${s.enabled ? "bg-paper" : ""}`}
                  >
                    <div className="flex flex-col">
                      <button
                        type="button"
                        aria-label={`Move ${s.label} up`}
                        disabled={i === 0}
                        onClick={() => moveSection(i, -1)}
                        className="flex h-3.5 w-6 cursor-pointer items-center justify-center text-faint hover:text-ink disabled:opacity-30"
                      >
                        <ChevronUp className="size-3" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Move ${s.label} down`}
                        disabled={i === draft.sections.length - 1}
                        onClick={() => moveSection(i, 1)}
                        className="flex h-3.5 w-6 cursor-pointer items-center justify-center text-faint hover:text-ink disabled:opacity-30"
                      >
                        <ChevronDown className="size-3" />
                      </button>
                    </div>
                    <span
                      className={`flex-1 text-[12.5px] ${s.enabled ? "font-medium" : "text-mute"}`}
                    >
                      {s.label}
                    </span>
                    <Toggle
                      label={`Show ${s.label}`}
                      checked={s.enabled}
                      onChange={(v) =>
                        set({
                          sections: draft.sections.map((x) =>
                            x.id === s.id ? { ...x, enabled: v } : x,
                          ),
                        })
                      }
                    />
                  </li>
                ))}
              </ul>
            </Group>

            <Group title="Access">
              <div className="py-2">
                <Segmented
                  label="Who can view"
                  value={draft.access}
                  onChange={(v) => set({ access: v })}
                  options={[
                    {
                      value: "public",
                      label: (
                        <>
                          <Globe2 className="size-3.5" /> Public
                        </>
                      ),
                    },
                    {
                      value: "password",
                      label: (
                        <>
                          <Lock className="size-3.5" /> Password
                        </>
                      ),
                    },
                    {
                      value: "invite",
                      label: (
                        <>
                          <Mail className="size-3.5" /> Invite
                        </>
                      ),
                    },
                  ]}
                />
                <p className="mt-2 text-[11.5px] text-mute">
                  {draft.access === "public" &&
                    "Anyone with the link can view. Search engines are blocked."}
                  {draft.access === "password" &&
                    "Visitors enter a shared password. Rotate it any time."}
                  {draft.access === "invite" &&
                    "Only invited emails can open the portal, via a magic link."}
                </p>
              </div>
              {draft.access === "password" && (
                <div className="flex items-center gap-2 py-2">
                  <input
                    readOnly
                    value="halden-press-2025"
                    aria-label="Portal password"
                    type="password"
                    className="h-8 min-w-0 flex-1 rounded-lg bg-paper px-2.5 font-mono text-[12px] ring-1 ring-line focus:outline-none"
                  />
                  <AppButton
                    size="sm"
                    onClick={() =>
                      notify({
                        title: "Password rotated",
                        body: "Existing sessions will be asked to sign in again.",
                        tone: "success",
                      })
                    }
                  >
                    <RefreshCw className="size-3.5" /> Rotate
                  </AppButton>
                </div>
              )}
              <Field label="Link expires" hint="Portal closes automatically on this date.">
                <input
                  type="date"
                  value={draft.expires}
                  onChange={(e) => set({ expires: e.target.value })}
                  aria-label="Expiry date"
                  className="h-8 rounded-lg bg-paper px-2 text-[12px] ring-1 ring-line focus:ring-ink/30 focus:outline-none"
                />
              </Field>
              <Field label="Collect visitor email" hint="Know exactly who downloaded what.">
                <Toggle
                  label="Collect visitor email"
                  checked={draft.requireEmail}
                  onChange={(v) => set({ requireEmail: v })}
                />
              </Field>
            </Group>

            <Group title="Downloads">
              <div className="py-2">
                <Segmented
                  label="Download quality"
                  value={draft.downloads}
                  onChange={(v) => set({ downloads: v })}
                  options={[
                    { value: "originals", label: "Originals" },
                    { value: "web", label: "Web-optimised" },
                    { value: "none", label: "View only" },
                  ]}
                />
              </div>
              <Field label="Watermark previews" hint="Overlay on images until downloaded.">
                <Toggle
                  label="Watermark previews"
                  checked={draft.watermark}
                  onChange={(v) => set({ watermark: v })}
                />
              </Field>
            </Group>

            <Group title="Domain">
              <div className="flex items-center gap-2 rounded-lg bg-paper px-3 py-2 ring-1 ring-line">
                <Globe2 className="size-3.5 text-faint" />
                <span className="min-w-0 flex-1 truncate font-mono text-[12px]">
                  {draft.domain}
                </span>
                {draft.domain.endsWith("chroma.page") ? (
                  <span className="text-[11px] text-mute">Default</span>
                ) : (
                  <span className="flex items-center gap-1 text-[11px] font-medium text-moss">
                    <BadgeCheck className="size-3.5" /> Verified
                  </span>
                )}
              </div>
            </Group>
          </div>

          {/* Live preview */}
          <div className="flex min-h-[560px] flex-col bg-sand/50 p-4 md:p-6 xl:min-h-0 xl:overflow-y-auto">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <div className="grid flex-1 grid-cols-3 gap-2 sm:max-w-[420px]">
                {[
                  { label: "Views", value: saved.views.toLocaleString() },
                  { label: "Downloads", value: saved.downloadCount },
                  { label: "Visitors", value: saved.visitors },
                ].map((s) => (
                  <div key={s.label} className="rounded-xl bg-surface px-3 py-2 ring-1 ring-line">
                    <div className="font-mono text-[10px] tracking-[0.06em] text-faint uppercase">
                      {s.label}
                    </div>
                    <div className="font-display text-[18px] font-medium tracking-[-0.02em]">
                      {s.value}
                    </div>
                  </div>
                ))}
              </div>
              <Segmented
                label="Preview device"
                size="sm"
                value={device}
                onChange={setDevice}
                options={[
                  { value: "desktop", label: <Monitor className="size-3.5" />, title: "Desktop" },
                  { value: "mobile", label: <Smartphone className="size-3.5" />, title: "Mobile" },
                ]}
              />
            </div>

            <div
              className={`mx-auto w-full transition-[max-width] duration-500 ${device === "mobile" ? "max-w-[360px]" : "max-w-[900px]"}`}
            >
              <div
                className={`overflow-hidden bg-surface shadow-window ring-1 ring-ink/[0.08] ${device === "mobile" ? "rounded-[28px] p-2" : "rounded-[14px]"}`}
              >
                <div
                  className={`flex h-8 items-center gap-2 px-3 ${device === "mobile" ? "justify-center" : "border-b border-line bg-paper-2/60"}`}
                >
                  {device === "desktop" && (
                    <span className="flex gap-1.5">
                      <i className="size-2.5 rounded-full bg-line-strong" />
                      <i className="size-2.5 rounded-full bg-line-strong" />
                      <i className="size-2.5 rounded-full bg-line-strong" />
                    </span>
                  )}
                  <span
                    className={`flex h-5 items-center gap-1 rounded-md bg-surface px-2.5 font-mono text-[10px] text-faint ring-1 ring-line ${device === "desktop" ? "mx-auto" : ""}`}
                  >
                    {draft.access !== "public" && <Lock className="size-2.5" />}
                    {draft.domain}
                  </span>
                  {device === "desktop" && <span className="w-[42px]" />}
                </div>
                <div className={device === "mobile" ? "overflow-hidden rounded-[20px]" : ""}>
                  <Preview p={draft} device={device} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NewPortalDialog
        open={creating}
        onClose={() => setCreating(false)}
        onCreated={(id) => {
          setActiveId(id);
          setMobileEditor(true);
        }}
      />
    </div>
  );
}
