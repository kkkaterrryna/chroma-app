import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight, Check, CheckCircle2, Download, Filter, Globe2, Search } from "lucide-react";
import {
  Avatar,
  Container,
  FileBadge,
  Reveal,
  SectionHeading,
  Serif,
  StatusTag,
  Tag,
} from "@/components/ui/primitives";
import { media, people } from "@/data/media";

function FeatureCard({
  index,
  title,
  copy,
  spec,
  to,
  children,
}: {
  index: string;
  title: string;
  copy: string;
  spec: string;
  to: string;
  children: ReactNode;
}) {
  const delay = ((Number(index) - 1) % 3) * 90;
  return (
    <Reveal delay={delay} className="h-full">
      <Link
        to={to}
        className="group flex h-full flex-col overflow-hidden rounded-[24px] bg-surface ring-1 ring-line transition-[box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:shadow-card"
      >
        <div className="relative h-[260px] overflow-hidden border-b border-line bg-paper-2/50">
          {children}
        </div>
        <div className="flex flex-1 flex-col p-6 md:p-7">
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-[11.5px] text-faint">{index}</span>
            <h3 className="font-display text-[20px] font-medium tracking-[-0.02em] md:text-[22px]">
              {title}
            </h3>
          </div>
          <p className="mt-3 text-[15px] leading-[1.6] text-mute">{copy}</p>
          <p className="mt-auto flex items-center justify-between gap-3 pt-5 font-mono text-[11px] tracking-[0.02em] text-ink-3">
            {spec}
            <ArrowRight className="size-4 shrink-0 text-faint opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-ink group-hover:opacity-100" />
          </p>
        </div>
      </Link>
    </Reveal>
  );
}

function LibrariesVisual() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center">
      <div className="relative h-[150px] w-[300px]">
        <div className="absolute top-4 left-0 h-[120px] w-[100px] -rotate-6 overflow-hidden rounded-xl bg-surface p-1 shadow-card ring-1 ring-line">
          <img src={media.stairs} alt="" className="size-full rounded-lg object-cover" />
          <FileBadge type="MP4" className="absolute top-2.5 left-2.5" />
        </div>
        <div className="absolute top-0 left-[100px] z-10 h-[136px] w-[108px] overflow-hidden rounded-xl bg-surface p-1 shadow-float ring-1 ring-line">
          <img src={media.vases} alt="" className="size-full rounded-lg object-cover" />
          <FileBadge type="RAW" className="absolute top-2.5 left-2.5" />
        </div>
        <div className="absolute top-4 right-0 flex h-[120px] w-[100px] rotate-6 flex-col rounded-xl bg-surface p-2.5 shadow-card ring-1 ring-line">
          <FileBadge type="PDF" />
          <div className="mt-3 h-1.5 w-3/4 rounded bg-ink/70" />
          <div className="mt-1.5 h-1 w-full rounded bg-ink/15" />
          <div className="mt-1 h-1 w-5/6 rounded bg-ink/15" />
          <div className="mt-1 h-1 w-2/3 rounded bg-ink/15" />
          <div className="mt-auto h-8 rounded bg-cobalt-soft" />
        </div>
      </div>
      <div className="mt-6 flex flex-wrap justify-center gap-1.5">
        {["JPG", "RAW", "PSD", "AI", "SVG", "MP4", "PDF", "FIG"].map((t) => (
          <span
            key={t}
            className="rounded-md bg-surface px-2 py-1 font-mono text-[10.5px] text-ink-3 ring-1 ring-line"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function CollectionsVisual() {
  return (
    <div className="absolute inset-0 p-6">
      <div className="rounded-xl bg-surface p-3 shadow-card ring-1 ring-line">
        <div className="flex items-center gap-1.5 text-[11.5px] font-medium">
          <Filter className="size-3.5 text-cobalt" /> Smart rules
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
          <Tag tone="outline">Tag is #ss25</Tag>
          <span className="font-mono text-[10px] text-faint">AND</span>
          <Tag tone="outline">
            Colour ≈ <i className="size-2.5 rounded-full bg-[#C9B79C]" />
          </Tag>
          <span className="font-mono text-[10px] text-faint">AND</span>
          <Tag tone="moss">Approved</Tag>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {[
          media.vases,
          media.portrait,
          media.dunes,
          media.studio,
          media.moodboard,
          media.skincare,
          media.stairs,
          media.leaves,
        ].map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className="aspect-[4/3] w-full rounded-lg object-cover ring-1 ring-ink/5"
          />
        ))}
      </div>
    </div>
  );
}

function PortalVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <div className="w-full max-w-[300px] overflow-hidden rounded-xl bg-[#F7F4EE] shadow-float ring-1 ring-line">
        <div className="flex items-center gap-2 border-b border-black/5 px-3 py-2">
          <Globe2 className="size-3.5 text-mute" />
          <span className="font-mono text-[10.5px] text-mute">brand.halden.co</span>
          <Tag tone="moss" className="ml-auto !h-[18px] !text-[9.5px]">
            Latest
          </Tag>
        </div>
        <div className="grid grid-cols-2 gap-2 p-3">
          <div className="flex h-16 items-center justify-center rounded-lg bg-[#23362B] font-display text-[12px] font-semibold tracking-[0.1em] text-[#ECE6D8]">
            HALDEN
          </div>
          <div className="flex h-16 items-center justify-center rounded-lg bg-[#ECE6D8] font-display text-[12px] font-semibold tracking-[0.1em] text-[#23362B]">
            HALDEN
          </div>
          <div className="col-span-2 flex h-7 overflow-hidden rounded-md">
            {["#23362B", "#ECE6D8", "#B5643F", "#9DAA94"].map((c) => (
              <span key={c} className="flex-1" style={{ background: c }} />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-black/5 bg-white px-3 py-2 text-[11px]">
          <span className="text-ink-3">Logo pack · SVG, PNG, EPS</span>
          <Download className="size-3.5 text-cobalt" />
        </div>
      </div>
    </div>
  );
}

function ApprovalsVisual() {
  const rows = [
    {
      v: "v3",
      note: "Warmer shadows, final crop",
      person: people.ines,
      status: "approved" as const,
    },
    { v: "v2", note: "Retouch skin, lift sage", person: people.ines, status: "changes" as const },
    { v: "v1", note: "First selects from shoot", person: people.ruth, status: "draft" as const },
  ];
  return (
    <div className="absolute inset-0 p-5 md:p-6">
      <div className="space-y-2">
        {rows.map((r, i) => (
          <div
            key={r.v}
            className={`flex items-center gap-3 rounded-xl bg-surface p-2.5 ring-1 ${i === 0 ? "shadow-card ring-cobalt/30" : "ring-line opacity-80"}`}
          >
            <img
              src={media.portrait}
              alt=""
              className={`size-10 rounded-lg object-cover ${i > 0 ? "grayscale-[0.5]" : ""}`}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[12px] font-medium">
                <span className="font-mono text-[11px] text-faint">{r.v}</span> Look07.tif
              </div>
              <div className="truncate text-[11px] text-mute">{r.note}</div>
            </div>
            <Avatar person={r.person} size={20} />
            <StatusTag status={r.status} />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 px-1 text-[11px] text-moss">
        <CheckCircle2 className="size-3.5" /> Signed off by Mara Lindqvist · 12 Feb, 16:40
      </div>
    </div>
  );
}

function SearchVisual() {
  return (
    <div className="absolute inset-0 p-6">
      <div className="flex h-11 items-center gap-2.5 rounded-xl bg-surface px-3.5 shadow-card ring-1 ring-line">
        <Search className="size-4 text-mute" />
        <span className="min-w-0 truncate text-[13px] text-ink">linen portrait, olive</span>
        <span className="-ml-1.5 h-4 w-px shrink-0 animate-pulse bg-cobalt" />
        <span className="ml-auto shrink-0 font-mono text-[10.5px] whitespace-nowrap text-faint">
          38 results
        </span>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <Tag tone="cobalt">Orientation: Portrait</Tag>
        <Tag tone="outline">
          <i className="size-2.5 rounded-full bg-[#5B5A3E]" /> Olive
        </Tag>
        <Tag tone="outline">Rights: Web</Tag>
        <Tag tone="outline">Photographer: R. Adeyemi</Tag>
      </div>
      <div className="mt-3 grid grid-cols-5 gap-2">
        {[media.portrait, media.leaves, media.vases, media.moodboard, media.skincare].map(
          (src, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-lg ${i === 0 ? "ring-2 ring-cobalt" : "ring-1 ring-ink/5"}`}
            >
              <img src={src} alt="" className="aspect-[4/5] w-full object-cover" />
            </div>
          ),
        )}
      </div>
    </div>
  );
}

function PermissionsVisual() {
  const cols = ["View", "Comment", "Download", "Edit"];
  const roles = [
    { name: "Owner", grants: [1, 1, 1, 1] },
    { name: "Editor", grants: [1, 1, 1, 1] },
    { name: "Reviewer", grants: [1, 1, 0, 0] },
    { name: "Client", grants: [1, 0, 1, 0] },
  ];
  return (
    <div className="absolute inset-0 p-6">
      <div className="overflow-hidden rounded-xl bg-surface shadow-card ring-1 ring-line">
        <div className="grid grid-cols-[1.2fr_repeat(4,1fr)] border-b border-line bg-paper-2/60 px-3 py-2 font-mono text-[9px] text-faint uppercase sm:grid-cols-[1.4fr_repeat(4,1fr)] sm:text-[10px] sm:tracking-[0.04em]">
          <span>Role</span>
          {cols.map((c) => (
            <span key={c} className="text-center">
              {c}
            </span>
          ))}
        </div>
        {roles.map((r) => (
          <div
            key={r.name}
            className="grid grid-cols-[1.2fr_repeat(4,1fr)] items-center border-b border-line px-3 py-2.5 last:border-0 sm:grid-cols-[1.4fr_repeat(4,1fr)]"
          >
            <span className="text-[12px] font-medium">{r.name}</span>
            {r.grants.map((g, i) => (
              <span key={i} className="flex justify-center">
                {g ? (
                  <span className="flex size-4 items-center justify-center rounded-[4px] bg-ink text-white">
                    <Check className="size-2.5" strokeWidth={3} />
                  </span>
                ) : (
                  <span className="size-4 rounded-[4px] ring-1 ring-line-strong" />
                )}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="product" className="py-16 md:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <SectionHeading
            eyebrow="Platform"
            title={
              <>
                One workspace for the <Serif>whole life</Serif> of an asset.
              </>
            }
            lede="From the first upload to the final hand-off, CHROMA keeps files, context and decisions together — so nobody has to ask where things are."
          />
          <Link
            to="/app/dashboard"
            className="group inline-flex shrink-0 lg:mb-2 items-center gap-1.5 rounded-full px-4 py-2 text-[14px] font-medium text-ink ring-1 ring-line-strong transition-colors hover:bg-surface"
          >
            Explore the platform{" "}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:mt-16 md:grid-cols-2 md:gap-5 xl:grid-cols-3">
          <FeatureCard
            index="01"
            to="/app/library"
            title="Centralised libraries"
            copy="Bring every image, video, layout and document into one library. Imports keep folder structure, metadata and EXIF intact."
            spec="120+ file types · Original quality · Bulk import"
          >
            <LibrariesVisual />
          </FeatureCard>
          <FeatureCard
            index="02"
            to="/app/collections"
            title="Collections & moodboards"
            copy="Build collections by hand, or set rules that keep them current. Switch any collection to a freeform board for direction-setting."
            spec="Rule-based sets · Canvas boards · Live updates"
          >
            <CollectionsVisual />
          </FeatureCard>
          <FeatureCard
            index="03"
            to="/app/portals"
            title="Brand asset portals"
            copy="Publish logos, colour, type and guidelines to a branded portal. Partners always download the current, approved version."
            spec="Custom domains · Usage notes · Download analytics"
          >
            <PortalVisual />
          </FeatureCard>
          <FeatureCard
            index="04"
            to="/app/approvals"
            title="Approvals & version tracking"
            copy="Stack versions on a single asset, compare them side by side and collect sign-off from the people who matter — with a record of who said yes."
            spec="Version stacks · Pinned comments · Due dates"
          >
            <ApprovalsVisual />
          </FeatureCard>
          <FeatureCard
            index="05"
            to="/app/library?q=portrait"
            title="Visual search & filters"
            copy="Search by name, tag, colour, orientation, photographer or licence. Save the filters you use most as views for the whole team."
            spec="Colour search · Saved views · Rights filters"
          >
            <SearchVisual />
          </FeatureCard>
          <FeatureCard
            index="06"
            to="/app/portals"
            title="Sharing & permissions"
            copy="Give teammates, freelancers and clients exactly the access they need. Expiring links and watermarked previews keep work in your hands."
            spec="Granular roles · Guest access · SSO & SCIM"
          >
            <PermissionsVisual />
          </FeatureCard>
        </div>
      </Container>
    </section>
  );
}
