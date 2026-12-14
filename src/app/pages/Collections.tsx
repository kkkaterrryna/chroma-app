import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { AlertTriangle, Clock, LayoutDashboard, Plus, Shapes, Sparkles, Star } from "lucide-react";
import { AvatarStack } from "@/components/ui/primitives";
import { people } from "@/data/media";
import AssetVisual from "../AssetVisual";
import { PageHeader } from "../AppLayout";
import { NewCollectionDialog } from "../dialogs";
import { useStore } from "../store";
import { AppButton } from "../ui";

export default function Collections() {
  const { collections, assets, boards } = useStore();
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);

  const smart = [
    {
      label: "Favourites",
      icon: Star,
      to: "/app/library?fav=1",
      count: assets.filter((a) => a.favourite).length,
      tone: "text-amber bg-amber-soft",
    },
    {
      label: "In review",
      icon: Clock,
      to: "/app/library?status=review",
      count: assets.filter((a) => a.status === "review").length,
      tone: "text-cobalt bg-cobalt-soft",
    },
    {
      label: "Expiring rights",
      icon: AlertTriangle,
      to: "/app/library?rights=expiring",
      count: assets.filter((a) => a.rights === "expiring").length,
      tone: "text-clay bg-clay-soft",
    },
    {
      label: "Brand assets",
      icon: Shapes,
      to: "/app/library?type=brand",
      count: assets.filter((a) => a.kind === "brand").length,
      tone: "text-moss bg-moss-soft",
    },
  ];

  return (
    <div className="h-full overflow-y-auto">
      <PageHeader
        title="Collections"
        meta={
          <>
            <span>{collections.length} collections</span>
            <span className="text-line-strong">·</span>
            <span>{Object.keys(boards).length} with moodboards</span>
          </>
        }
        actions={
          <AppButton variant="primary" onClick={() => setCreating(true)}>
            <Plus className="size-3.5" /> New collection
          </AppButton>
        }
      />

      <div className="px-4 py-6 md:px-6">
        <div className="flex items-center gap-2 font-mono text-[10.5px] tracking-[0.1em] text-faint uppercase">
          <Sparkles className="size-3.5" /> Smart collections
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {smart.map((s) => (
            <Link
              key={s.label}
              to={s.to}
              className="flex items-center gap-3 rounded-xl bg-surface p-3 ring-1 ring-line transition-shadow hover:shadow-card"
            >
              <span className={`flex size-9 items-center justify-center rounded-lg ${s.tone}`}>
                <s.icon className="size-4" strokeWidth={1.75} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium">{s.label}</span>
                <span className="block text-[11.5px] text-mute">Updates automatically</span>
              </span>
              <span className="font-mono text-[12px] text-ink-3">{s.count}</span>
            </Link>
          ))}
        </div>

        <div className="mt-8 font-mono text-[10.5px] tracking-[0.1em] text-faint uppercase">
          All collections
        </div>
        <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {collections.map((c) => {
            const items = assets
              .filter((a) => a.collection === c.id)
              .sort((a, b) => b.updatedAt - a.updatedAt);
            const cover = items.slice(0, 3);
            const owners = [...new Set(items.map((a) => a.owner))].map((k) => people[k]);
            return (
              <article
                key={c.id}
                className="group flex flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-line transition-shadow hover:shadow-card"
              >
                <Link
                  to={`/app/library?collection=${c.id}`}
                  className="grid h-44 grid-cols-[1.4fr_1fr] grid-rows-2 gap-0.5 overflow-hidden bg-slate"
                  aria-label={`Open ${c.name}`}
                >
                  {cover.length === 0 ? (
                    <span
                      className="col-span-2 row-span-2 flex items-center justify-center text-[12.5px] text-mute"
                      style={{ background: `${c.colour}14` }}
                    >
                      Empty — add assets from the library
                    </span>
                  ) : (
                    cover.map((a, i) => (
                      <AssetVisual
                        key={a.id}
                        asset={a}
                        showPlay={false}
                        className={`size-full transition-transform duration-500 group-hover:scale-[1.02] ${i === 0 ? "row-span-2" : ""} ${cover.length === 1 ? "col-span-2" : ""} ${cover.length === 2 && i === 1 ? "row-span-2" : ""}`}
                      />
                    ))
                  )}
                </Link>
                <div className="flex flex-1 flex-col p-4">
                  <div className="flex items-center gap-2">
                    <i className="size-2.5 shrink-0 rounded-[3px]" style={{ background: c.colour }} />
                    <h3 className="min-w-0 flex-1 truncate text-[14px] font-semibold">{c.name}</h3>
                    <span className="font-mono text-[11px] text-faint">{items.length}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-mute">
                    {c.description}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                    <span className="flex min-w-0 items-center gap-2 text-[11.5px] text-mute">
                      {owners.length > 0 && <AvatarStack people={owners} size={20} />}
                      <span className="truncate">{c.client}</span>
                    </span>
                    <div className="flex shrink-0 gap-1.5">
                      <AppButton size="sm" onClick={() => navigate(`/app/collections/${c.id}`)}>
                        <LayoutDashboard className="size-3.5" /> Board
                      </AppButton>
                      <AppButton
                        size="sm"
                        variant="primary"
                        onClick={() => navigate(`/app/library?collection=${c.id}`)}
                      >
                        Open
                      </AppButton>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
          <button
            type="button"
            onClick={() => setCreating(true)}
            className="flex min-h-[300px] cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-line-strong text-mute transition-colors hover:border-ink/40 hover:bg-surface hover:text-ink"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-surface ring-1 ring-line">
              <Plus className="size-5" />
            </span>
            <span className="text-[13.5px] font-medium">New collection</span>
            <span className="max-w-[220px] text-center text-[12px]">
              Group assets for a client, a shoot or an idea.
            </span>
          </button>
        </div>
      </div>
      <NewCollectionDialog open={creating} onClose={() => setCreating(false)} />
    </div>
  );
}
