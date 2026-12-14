import { useEffect, useState, type DragEvent } from "react";
import { Link, useSearchParams } from "react-router";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Columns3,
  Globe2,
  LayoutDashboard,
  LayoutTemplate,
  Library,
  List,
  X,
} from "lucide-react";
import { Avatar, AvatarStack } from "@/components/ui/primitives";
import { people, roles } from "@/data/media";
import { PageHeader } from "../AppLayout";
import { projectProgress, projectStatuses, type Project, type ProjectStatus } from "../data";
import { useStore } from "../store";
import { IconButton, Menu, MenuItem, Progress, Segmented } from "../ui";

const statusOf = (s: ProjectStatus) => projectStatuses.find((x) => x.value === s)!;

function DueTag({ p }: { p: Project }) {
  const tone =
    p.status === "delivered"
      ? "text-moss"
      : p.dueState === "overdue"
        ? "text-clay"
        : p.dueState === "soon"
          ? "text-amber"
          : "text-mute";
  return (
    <span className={`inline-flex items-center gap-1 font-mono text-[10.5px] ${tone}`}>
      {p.status === "delivered" ? <Check className="size-3" /> : <Clock className="size-3" />}
      {p.status === "delivered" ? "Delivered" : p.due}
    </span>
  );
}

function ProjectCard({
  p,
  onOpen,
  draggable,
}: {
  p: Project;
  onOpen: () => void;
  draggable?: boolean;
}) {
  const progress = projectProgress(p);
  return (
    <button
      type="button"
      onClick={onOpen}
      draggable={draggable}
      onDragStart={(e) => {
        e.dataTransfer.setData("text/project", p.id);
        e.dataTransfer.effectAllowed = "move";
      }}
      className="group block w-full cursor-pointer overflow-hidden rounded-xl bg-surface text-left ring-1 ring-line transition-shadow hover:shadow-card active:cursor-grabbing"
    >
      <div className="relative h-24 overflow-hidden">
        <img
          src={p.cover}
          alt=""
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
        <span className="absolute bottom-2 left-3 text-[11px] font-medium text-white/90">
          {p.client}
        </span>
      </div>
      <div className="p-3">
        <div className="text-[13.5px] leading-snug font-medium">{p.name}</div>
        <div className="mt-2.5">
          <Progress value={progress} tone={p.status === "delivered" ? "bg-moss" : "bg-cobalt"} />
        </div>
        <div className="mt-2.5 flex items-center justify-between">
          <DueTag p={p} />
          <AvatarStack people={p.team.map((k) => people[k])} size={20} />
        </div>
      </div>
    </button>
  );
}

function Detail({ p, onClose }: { p: Project; onClose: () => void }) {
  const { updateProject, toggleMilestone, getCollection, portals, assets, approvals, notify } =
    useStore();
  const col = p.collection ? getCollection(p.collection) : undefined;
  const portal = portals.find((x) => x.id === p.portal);
  const colAssets = assets.filter((a) => a.collection === p.collection);
  const openReviews = approvals.filter(
    (r) => !r.closed && colAssets.some((a) => a.id === r.assetId),
  );
  const progress = projectProgress(p);
  const status = statusOf(p.status);

  return (
    <div className="flex h-full flex-col bg-surface">
      <div className="relative h-36 shrink-0 overflow-hidden">
        <img src={p.cover} alt="" className="size-full object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
        <IconButton
          label="Close project"
          onClick={onClose}
          className="absolute top-3 right-3 bg-surface/85 backdrop-blur hover:bg-surface"
        >
          <X className="size-4" />
        </IconButton>
        <div className="absolute right-5 bottom-4 left-5 text-white">
          <div className="text-[12px] text-white/75">{p.client}</div>
          <h2 className="font-display text-[22px] leading-tight font-medium tracking-[-0.02em]">
            {p.name}
          </h2>
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-5">
        <div className="flex flex-wrap items-center gap-2">
          <Menu
            width={210}
            trigger={({ toggle, open }) => (
              <button
                type="button"
                onClick={toggle}
                aria-expanded={open}
                className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg bg-paper px-3 text-[12.5px] font-medium ring-1 ring-line hover:ring-line-strong"
              >
                <i className={`size-2 rounded-full ${status.tone}`} />
                {status.label}
                <ChevronDown className="size-3.5 text-faint" />
              </button>
            )}
          >
            {(close) =>
              projectStatuses.map((s) => (
                <MenuItem
                  key={s.value}
                  selected={p.status === s.value}
                  onClick={() => {
                    updateProject(p.id, { status: s.value });
                    notify({ title: `Moved to ${s.label}`, body: p.name, tone: "success" });
                    close();
                  }}
                >
                  <i className={`size-2 rounded-full ${s.tone}`} /> {s.label}
                </MenuItem>
              ))
            }
          </Menu>
          <span className="inline-flex h-8 items-center rounded-lg bg-paper px-3 ring-1 ring-line">
            <DueTag p={p} />
          </span>
          <span className="inline-flex h-8 items-center rounded-lg bg-paper px-3 font-mono text-[11px] text-ink-3 ring-1 ring-line">
            {p.budget}
          </span>
        </div>

        <div>
          <div className="mb-2 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
            Brief
          </div>
          <p className="text-[13px] leading-[1.6] text-ink-2">{p.brief}</p>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
              Milestones
            </span>
            <span className="font-mono text-[11px] text-ink-3">{progress}%</span>
          </div>
          <Progress value={progress} tone={p.status === "delivered" ? "bg-moss" : "bg-cobalt"} />
          <ol className="mt-3 space-y-1">
            {p.milestones.map((m, i) => {
              const next = !m.done && p.milestones.slice(0, i).every((x) => x.done);
              return (
                <li key={m.label}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={m.done}
                    onClick={() => toggleMilestone(p.id, i)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-paper ${next ? "bg-cobalt-mist" : ""}`}
                  >
                    <span
                      className={`flex size-[18px] shrink-0 items-center justify-center rounded-full ${m.done ? "bg-moss text-white" : next ? "ring-2 ring-cobalt" : "ring-1 ring-line-strong"}`}
                    >
                      {m.done && <Check className="size-3" strokeWidth={3} />}
                    </span>
                    <span
                      className={`min-w-0 flex-1 text-[13px] ${m.done ? "text-mute line-through" : "text-ink"}`}
                    >
                      {m.label}
                    </span>
                    {next && (
                      <span className="rounded-full bg-cobalt px-1.5 py-0.5 text-[10px] font-medium text-white">
                        Next
                      </span>
                    )}
                    <span className="font-mono text-[10.5px] text-faint">{m.date}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div>
          <div className="mb-2 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
            Linked
          </div>
          <div className="space-y-1.5">
            {col && (
              <>
                <Link
                  to={`/app/library?collection=${col.id}`}
                  className="flex items-center gap-3 rounded-lg p-2.5 ring-1 ring-line hover:bg-paper"
                >
                  <Library className="size-4 text-mute" />
                  <span className="min-w-0 flex-1 truncate text-[12.5px]">
                    <span className="font-medium">{col.name}</span>
                    <span className="text-mute"> · {colAssets.length} assets</span>
                  </span>
                  <ArrowUpRight className="size-3.5 text-faint" />
                </Link>
                <Link
                  to={`/app/collections/${col.id}`}
                  className="flex items-center gap-3 rounded-lg p-2.5 ring-1 ring-line hover:bg-paper"
                >
                  <LayoutDashboard className="size-4 text-mute" />
                  <span className="flex-1 text-[12.5px] font-medium">Moodboard</span>
                  <ArrowUpRight className="size-3.5 text-faint" />
                </Link>
              </>
            )}
            <Link
              to="/app/approvals"
              className="flex items-center gap-3 rounded-lg p-2.5 ring-1 ring-line hover:bg-paper"
            >
              <CheckCircle2 className="size-4 text-mute" />
              <span className="flex-1 text-[12.5px]">
                <span className="font-medium">Approvals</span>
                <span className="text-mute">
                  {" "}
                  · {openReviews.length ? `${openReviews.length} open` : "none open"}
                </span>
              </span>
              <ArrowUpRight className="size-3.5 text-faint" />
            </Link>
            {portal && (
              <Link
                to="/app/portals"
                className="flex items-center gap-3 rounded-lg p-2.5 ring-1 ring-line hover:bg-paper"
              >
                <Globe2 className="size-4 text-mute" />
                <span className="min-w-0 flex-1 truncate text-[12.5px]">
                  <span className="font-medium">{portal.name}</span>
                  <span className="text-mute"> · {portal.status === "live" ? "live" : "draft"}</span>
                </span>
                <ArrowUpRight className="size-3.5 text-faint" />
              </Link>
            )}
          </div>
        </div>

        <div>
          <div className="mb-2 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
            Team
          </div>
          <ul className="space-y-1">
            {p.team.map((k) => (
              <li key={k} className="flex items-center gap-2.5 py-1">
                <Avatar person={people[k]} size={28} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[12.5px] font-medium">{people[k].name}</span>
                  <span className="block text-[11px] text-mute">{roles[k]}</span>
                </span>
                {k === p.lead && (
                  <span className="rounded-full bg-slate px-2 py-0.5 text-[10.5px] font-medium text-ink-3">
                    Lead
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const { projects, updateProject, notify } = useStore();
  const [params, setParams] = useSearchParams();
  const openId = params.get("project");
  const open = projects.find((p) => p.id === openId);
  const [view, setView] = useState<"board" | "list">("board");
  const [over, setOver] = useState<ProjectStatus | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openId) setParams({}, { replace: true });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId, setParams]);

  const openProject = (id: string) => setParams({ project: id }, { replace: !!openId });
  const close = () => setParams({}, { replace: true });

  const drop = (e: DragEvent, status: ProjectStatus) => {
    e.preventDefault();
    setOver(null);
    const id = e.dataTransfer.getData("text/project");
    const p = projects.find((x) => x.id === id);
    if (!p || p.status === status) return;
    updateProject(id, { status });
    notify({ title: `Moved to ${statusOf(status).label}`, body: p.name, tone: "success" });
  };

  const active = projects.filter((p) => p.status !== "delivered").length;

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Projects"
        meta={
          <>
            <span>{active} active</span>
            <span className="text-line-strong">·</span>
            <span>{projects.filter((p) => p.dueState === "soon").length} due today</span>
            <span className="hidden text-line-strong sm:inline">·</span>
            <span className="hidden sm:inline">Drag cards between stages</span>
          </>
        }
        actions={
          <>
            <Segmented
              label="View"
              size="sm"
              value={view}
              onChange={setView}
              options={[
                { value: "board", label: <Columns3 className="size-3.5" />, title: "Board" },
                { value: "list", label: <List className="size-3.5" />, title: "List" },
              ]}
            />
            <Link
              to="/app/templates"
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-3.5 text-[13px] font-medium text-surface hover:bg-ink-3"
            >
              <LayoutTemplate className="size-3.5" /> New from template
            </Link>
          </>
        }
      />

      <div className="min-h-0 flex-1 overflow-auto">
        {view === "board" ? (
          <div className="flex min-h-full gap-4 p-4 md:p-6">
            {projectStatuses.map((s) => {
              const list = projects.filter((p) => p.status === s.value);
              return (
                <section
                  key={s.value}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setOver(s.value);
                  }}
                  onDragLeave={() => setOver((o) => (o === s.value ? null : o))}
                  onDrop={(e) => drop(e, s.value)}
                  className={`flex w-[280px] shrink-0 flex-col rounded-2xl p-2 transition-colors md:w-auto md:min-w-[240px] md:flex-1 ${over === s.value ? "bg-cobalt-mist ring-2 ring-cobalt/40" : "bg-paper-2/70 ring-1 ring-line"}`}
                >
                  <header className="flex items-center gap-2 px-2 pt-1.5 pb-3">
                    <i className={`size-2 rounded-full ${s.tone}`} />
                    <h2 className="text-[13px] font-semibold">{s.label}</h2>
                    <span className="ml-auto font-mono text-[11px] text-faint">{list.length}</span>
                  </header>
                  <div className="flex flex-1 flex-col gap-2">
                    {list.map((p) => (
                      <ProjectCard key={p.id} p={p} draggable onOpen={() => openProject(p.id)} />
                    ))}
                    {list.length === 0 && (
                      <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-line-strong p-6 text-center text-[12px] text-faint">
                        Drop a project here
                      </div>
                    )}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="overflow-x-auto p-4 md:p-6">
            <table className="w-full min-w-[760px] text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-line font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                  <th className="py-2.5 pl-2 font-normal">Project</th>
                  <th className="py-2.5 font-normal">Stage</th>
                  <th className="w-[160px] py-2.5 font-normal">Progress</th>
                  <th className="py-2.5 font-normal">Lead</th>
                  <th className="py-2.5 font-normal">Team</th>
                  <th className="py-2.5 pr-2 text-right font-normal">Due</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => {
                  const s = statusOf(p.status);
                  const progress = projectProgress(p);
                  return (
                    <tr
                      key={p.id}
                      onClick={() => openProject(p.id)}
                      className={`cursor-pointer border-b border-line transition-colors ${openId === p.id ? "bg-cobalt-mist" : "hover:bg-surface"}`}
                    >
                      <td className="py-2.5 pl-2">
                        <div className="flex items-center gap-3">
                          <img src={p.cover} alt="" className="size-9 rounded-md object-cover" />
                          <div className="min-w-0">
                            <div className="truncate font-medium text-ink">{p.name}</div>
                            <div className="text-[11.5px] text-mute">{p.client}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-2.5">
                        <span className="inline-flex items-center gap-1.5 text-ink-3">
                          <i className={`size-2 rounded-full ${s.tone}`} /> {s.label}
                        </span>
                      </td>
                      <td className="py-2.5 pr-6">
                        <div className="flex items-center gap-2">
                          <div className="flex-1">
                            <Progress value={progress} />
                          </div>
                          <span className="w-8 text-right font-mono text-[10.5px] text-faint">
                            {progress}%
                          </span>
                        </div>
                      </td>
                      <td className="py-2.5 text-ink-3">{people[p.lead].name}</td>
                      <td className="py-2.5">
                        <AvatarStack people={p.team.map((k) => people[k])} size={20} />
                      </td>
                      <td className="py-2.5 pr-2 text-right">
                        <DueTag p={p} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close project"
            onClick={close}
            className="fade fixed inset-0 z-[var(--z-overlay)] cursor-default bg-ink/20"
          />
          <aside className="rise fixed inset-y-0 right-0 z-[var(--z-sheet)] w-[min(440px,100vw)] border-l border-line shadow-float [animation-duration:350ms]">
            <Detail key={open.id} p={open} onClose={close} />
          </aside>
        </>
      )}
    </div>
  );
}
