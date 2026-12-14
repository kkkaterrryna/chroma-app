import { useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Download,
  FolderKanban,
  Globe2,
  LayoutTemplate,
  Library,
  MessageSquare,
  Upload,
  UserPlus,
} from "lucide-react";
import { Avatar, AvatarStack } from "@/components/ui/primitives";
import { people, type PersonKey } from "@/data/media";
import AssetVisual from "../AssetVisual";
import { ME, projectProgress, projectStatuses } from "../data";
import { InviteDialog } from "../dialogs";
import { useStore } from "../store";
import { Progress } from "../ui";

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "Working late";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

function Card({
  title,
  action,
  children,
  className = "",
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-2xl bg-surface ring-1 ring-line ${className}`}>
      <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-3">
        <h2 className="text-[13.5px] font-semibold">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function CardLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-1 text-[12.5px] font-medium text-mute hover:text-ink"
    >
      {children}
      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export default function Dashboard() {
  const { approvals, assets, projects, portals, getAsset, pendingForMe } = useStore();
  const [invite, setInvite] = useState(false);

  const mine = approvals.filter(
    (r) => !r.closed && r.reviewers.some((v) => v.person === ME && v.decision === "pending"),
  );
  const overdue = mine.filter((r) => r.dueState === "overdue").length;
  const active = projects.filter((p) => p.status !== "delivered");
  const dueToday = active.find((p) => p.dueState === "soon");
  const recent = [...assets].sort((a, b) => b.updatedAt - a.updatedAt).slice(0, 6);
  const expiring = assets.filter((a) => a.rights === "expiring");
  const downloads = portals.reduce((n, p) => n + p.downloadCount, 0);

  const activity = useMemo(() => {
    const items: { who: PersonKey; text: ReactNode; when: string; to: string; icon: ReactNode }[] =
      [];
    approvals.forEach((r) => {
      const a = getAsset(r.assetId);
      if (!a) return;
      r.reviewers
        .filter((v) => v.decision !== "pending")
        .forEach((v) =>
          items.push({
            who: v.person,
            text: (
              <>
                {v.decision === "approved" ? "approved" : "requested changes on"}{" "}
                <span className="font-medium text-ink">{a.name}</span>
              </>
            ),
            when: r.requestedAt,
            to: `/app/approvals?request=${r.id}`,
            icon:
              v.decision === "approved" ? (
                <CheckCircle2 className="size-3 text-moss" />
              ) : (
                <AlertTriangle className="size-3 text-clay" />
              ),
          }),
        );
    });
    assets.forEach((a) =>
      a.comments.slice(-1).forEach((c) =>
        items.push({
          who: c.by,
          text: (
            <>
              commented on <span className="font-medium text-ink">{a.name}</span>
            </>
          ),
          when: c.when,
          to: `/app/library/${a.id}`,
          icon: <MessageSquare className="size-3 text-cobalt" />,
        }),
      ),
    );
    // Freshest first: "Just now" and minute/hour stamps float above days.
    const rank = (w: string) =>
      w === "Just now" ? 0 : /m ago/.test(w) ? 1 : /h ago/.test(w) ? 2 : w === "Yesterday" ? 3 : 4;
    return items.sort((a, b) => rank(a.when) - rank(b.when)).slice(0, 7);
  }, [approvals, assets, getAsset]);

  const stats = [
    {
      label: "Waiting on you",
      value: pendingForMe,
      note: overdue ? `${overdue} overdue` : "On track",
      tone: overdue ? "text-clay" : "text-moss",
      to: "/app/approvals",
      icon: CheckCircle2,
    },
    {
      label: "Active projects",
      value: active.length,
      note: dueToday ? `${dueToday.name.split(" ")[0]} due today` : "Nothing due today",
      tone: dueToday ? "text-amber" : "text-mute",
      to: "/app/projects",
      icon: FolderKanban,
    },
    {
      label: "Assets in library",
      value: assets.length,
      note: `${assets.filter((a) => a.status === "draft").length} drafts to tidy`,
      tone: "text-mute",
      to: "/app/library",
      icon: Library,
    },
    {
      label: "Portal downloads",
      value: downloads,
      note: `${portals.filter((p) => p.status === "live").length} portals live`,
      tone: "text-mute",
      to: "/app/portals",
      icon: Download,
    },
  ];

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-[1240px] px-4 py-6 md:px-6 md:py-8">
        {/* Greeting */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] tracking-[0.12em] text-faint uppercase">
              Northfold Studio
            </p>
            <h1 className="mt-2 font-display text-[28px] leading-tight font-medium tracking-[-0.03em] md:text-[34px]">
              {greeting()}, {people[ME].name.split(" ")[0]}.
            </h1>
            <p className="mt-1.5 max-w-[560px] text-[14px] text-mute">
              {pendingForMe
                ? `${pendingForMe} ${pendingForMe === 1 ? "review needs" : "reviews need"} your sign-off${overdue ? `, ${overdue} of them overdue` : ""}.`
                : "You're all caught up on reviews."}{" "}
              {dueToday ? `${dueToday.name} is due today.` : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/app/library"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-cobalt px-3.5 text-[13px] font-medium text-white hover:bg-cobalt-deep"
            >
              <Upload className="size-3.5" /> Upload
            </Link>
            <Link
              to="/app/templates"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-surface px-3.5 text-[13px] font-medium ring-1 ring-line-strong hover:bg-white"
            >
              <LayoutTemplate className="size-3.5" /> New project
            </Link>
            <button
              type="button"
              onClick={() => setInvite(true)}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-surface px-3.5 text-[13px] font-medium ring-1 ring-line-strong hover:bg-white"
            >
              <UserPlus className="size-3.5" /> Invite
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map((s) => (
            <Link
              key={s.label}
              to={s.to}
              className="group rounded-2xl bg-surface p-4 ring-1 ring-line transition-shadow hover:shadow-card"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12.5px] text-mute">{s.label}</span>
                <s.icon className="size-4 text-faint transition-colors group-hover:text-ink" />
              </div>
              <div className="mt-3 font-display text-[32px] leading-none font-medium tracking-[-0.03em] tabular-nums">
                {s.value.toLocaleString()}
              </div>
              <div className={`mt-2 text-[12px] ${s.tone}`}>{s.note}</div>
            </Link>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-[1fr_360px]">
          <div className="space-y-5">
            {/* Needs you */}
            <Card
              title="Needs your review"
              action={<CardLink to="/app/approvals">All approvals</CardLink>}
            >
              {mine.length === 0 ? (
                <div className="flex items-center gap-3 px-5 pb-5 text-[13px] text-mute">
                  <span className="flex size-9 items-center justify-center rounded-full bg-moss-soft text-moss">
                    <CheckCircle2 className="size-4" />
                  </span>
                  You're all caught up. New requests will show up here.
                </div>
              ) : (
                <ul className="px-2 pb-2">
                  {mine.map((r) => {
                    const a = getAsset(r.assetId)!;
                    return (
                      <li key={r.id}>
                        <Link
                          to={`/app/approvals?request=${r.id}`}
                          className="group flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-paper"
                        >
                          <AssetVisual
                            asset={a}
                            showPlay={false}
                            className="size-12 shrink-0 rounded-lg ring-1 ring-ink/5"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="truncate text-[13.5px] font-medium">{a.name}</span>
                              <span className="font-mono text-[10.5px] text-faint">
                                v{a.version}
                              </span>
                            </div>
                            <div className="mt-0.5 truncate text-[12px] text-mute">{r.message}</div>
                          </div>
                          <span
                            className={`hidden shrink-0 items-center gap-1 font-mono text-[11px] sm:inline-flex ${r.dueState === "overdue" ? "text-clay" : r.dueState === "soon" ? "text-amber" : "text-mute"}`}
                          >
                            <Clock className="size-3" />
                            {r.dueState === "overdue" ? "Overdue" : r.due}
                          </span>
                          <span className="inline-flex h-8 shrink-0 items-center rounded-lg bg-ink px-3 text-[12px] font-medium text-surface transition-colors group-hover:bg-ink-3">
                            Review
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </Card>

            {/* Projects */}
            <Card
              title="Active projects"
              action={<CardLink to="/app/projects">All projects</CardLink>}
            >
              <div className="grid gap-3 px-5 pb-5 md:grid-cols-2">
                {active.slice(0, 4).map((p) => {
                  const progress = projectProgress(p);
                  const next = p.milestones.find((m) => !m.done);
                  const status = projectStatuses.find((s) => s.value === p.status)!;
                  return (
                    <Link
                      key={p.id}
                      to={`/app/projects?project=${p.id}`}
                      className="group flex gap-3 rounded-xl p-3 ring-1 ring-line transition-shadow hover:shadow-card"
                    >
                      <img
                        src={p.cover}
                        alt=""
                        className="size-16 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-[11px] text-mute">
                          <i className={`size-1.5 rounded-full ${status.tone}`} />
                          {status.label}
                          <span className="text-line-strong">·</span>
                          <span className={p.dueState === "soon" ? "text-amber" : ""}>
                            Due {p.due}
                          </span>
                        </div>
                        <div className="mt-0.5 truncate text-[13.5px] font-medium">{p.name}</div>
                        <div className="mt-2">
                          <Progress value={progress} />
                        </div>
                        <div className="mt-1.5 flex items-center justify-between gap-2">
                          <span className="truncate text-[11.5px] text-mute">
                            {next ? `Next: ${next.label}` : "All milestones done"}
                          </span>
                          <span className="font-mono text-[10.5px] text-faint">{progress}%</span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </Card>

            {/* Recent */}
            <Card
              title="Recently updated"
              action={<CardLink to="/app/library">Open library</CardLink>}
            >
              <div className="grid grid-cols-3 gap-3 px-5 pb-5 sm:grid-cols-6">
                {recent.map((a) => (
                  <Link key={a.id} to={`/app/library/${a.id}`} className="group min-w-0">
                    <AssetVisual
                      asset={a}
                      showPlay={false}
                      className="aspect-square w-full rounded-lg ring-1 ring-ink/5 transition-transform group-hover:scale-[1.02]"
                    />
                    <div className="mt-1.5 truncate text-[11.5px] text-ink-3">{a.name}</div>
                    <div className="font-mono text-[10px] text-faint">{a.updated}</div>
                  </Link>
                ))}
              </div>
            </Card>
          </div>

          <div className="space-y-5">
            <Card title="Activity">
              <ol className="px-5 pb-4">
                {activity.map((a, i) => (
                  <li key={i}>
                    <Link
                      to={a.to}
                      className="-mx-2 flex items-start gap-3 rounded-lg px-2 py-2.5 hover:bg-paper"
                    >
                      <span className="relative shrink-0">
                        <Avatar person={people[a.who]} size={28} />
                        <span className="absolute -right-1 -bottom-1 flex size-4 items-center justify-center rounded-full bg-surface ring-1 ring-line">
                          {a.icon}
                        </span>
                      </span>
                      <span className="min-w-0 flex-1 text-[12.5px] leading-snug text-ink-3">
                        <span className="font-medium text-ink">
                          {people[a.who].name.split(" ")[0]}
                        </span>{" "}
                        {a.text}
                        <span className="mt-0.5 block font-mono text-[10.5px] text-faint">
                          {a.when}
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </Card>

            {expiring.length > 0 && (
              <section className="rounded-2xl bg-amber-soft/60 p-5 ring-1 ring-amber/30">
                <div className="flex items-center gap-2 text-[13.5px] font-semibold text-ink">
                  <AlertTriangle className="size-4 text-amber" /> Usage rights expiring
                </div>
                <ul className="mt-3 space-y-2">
                  {expiring.map((a) => (
                    <li key={a.id}>
                      <Link
                        to={`/app/library/${a.id}`}
                        className="flex items-center gap-3 rounded-lg bg-surface/70 p-2 ring-1 ring-amber/20 hover:bg-surface"
                      >
                        <AssetVisual asset={a} className="size-9 shrink-0 rounded-md" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[12.5px] font-medium">{a.name}</span>
                          <span className="block truncate text-[11.5px] text-mute">
                            {a.rightsNote}
                          </span>
                        </span>
                        <ArrowUpRight className="size-3.5 text-faint" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <Card
              title="Shared portals"
              action={<CardLink to="/app/portals">Manage</CardLink>}
            >
              <ul className="px-5 pb-4">
                {portals.map((p) => (
                  <li key={p.id}>
                    <Link
                      to="/app/portals"
                      className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-paper"
                    >
                      <img src={p.cover} alt="" className="size-9 rounded-md object-cover" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[12.5px] font-medium">{p.name}</span>
                        <span className="flex items-center gap-1 font-mono text-[10.5px] text-faint">
                          <Globe2 className="size-3" /> {p.domain}
                        </span>
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10.5px] font-medium ${p.status === "live" ? "bg-moss-soft text-moss" : "bg-slate text-mute"}`}
                      >
                        {p.status === "live" ? "Live" : "Draft"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>

            <section className="rounded-2xl bg-ink p-5 text-surface">
              <div className="text-[13.5px] font-semibold">Your team</div>
              <div className="mt-3 flex items-center justify-between">
                <AvatarStack
                  people={(["mara", "daniel", "ines", "theo", "ruth"] as PersonKey[]).map(
                    (k) => people[k],
                  )}
                  size={30}
                  ring="ring-ink"
                />
                <button
                  type="button"
                  onClick={() => setInvite(true)}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-white/10 px-3 text-[12px] font-medium hover:bg-white/15"
                >
                  <UserPlus className="size-3.5" /> Invite
                </button>
              </div>
              <p className="mt-3 text-[12px] leading-snug text-white/55">
                Guests and clients never count as seats on the Studio plan.
              </p>
            </section>
          </div>
        </div>
      </div>
      <InviteDialog open={invite} onClose={() => setInvite(false)} />
    </div>
  );
}
