import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, Outlet, useLocation, useNavigate, useSearchParams } from "react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  ChevronsUpDown,
  FolderKanban,
  Globe2,
  HelpCircle,
  Keyboard,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  Library,
  LogOut,
  Menu as MenuIcon,
  MessageSquare,
  Plus,
  RotateCcw,
  Search,
  Shapes,
  Sparkles,
  UserPlus,
  X,
} from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { Avatar } from "@/components/ui/primitives";
import { people, roles, type PersonKey } from "@/data/media";
import { ME } from "./data";
import { useStore } from "./store";
import { IconButton, Kbd, Menu, MenuAction, ToastHost } from "./ui";
import { InviteDialog, NewCollectionDialog } from "./dialogs";

type NavItem = {
  to: string;
  label: string;
  icon: typeof Library;
  match?: (path: string, search: URLSearchParams) => boolean;
  badge?: number;
};

function WorkspaceSwitcher() {
  const { notify } = useStore();
  return (
    <Menu
      width={248}
      trigger={({ toggle, open }) => (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 rounded-lg px-1.5 py-1 text-left hover:bg-ink/[0.04]"
        >
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[13px] font-semibold">Northfold Studio</span>
            <span className="block text-[11px] text-faint">Studio plan · 14 members</span>
          </span>
          <ChevronsUpDown className="size-3.5 shrink-0 text-faint" />
        </button>
      )}
    >
      {(close) => (
        <div>
          <div className="px-2.5 pt-1 pb-2 font-mono text-[10.5px] tracking-[0.08em] text-faint uppercase">
            Workspaces
          </div>
          {[
            { name: "Northfold Studio", meta: "Studio · 14 members", on: true, colour: "#16171B" },
            { name: "Halden & Co.", meta: "Guest · brand portal", on: false, colour: "#23362B" },
            { name: "Inès — Personal", meta: "Starter · 1 member", on: false, colour: "#B9A2C4" },
          ].map((w) => (
            <button
              key={w.name}
              type="button"
              onClick={() => {
                close();
                if (!w.on)
                  notify({
                    title: `${w.name} is a sample workspace`,
                    body: "This demo keeps you in Northfold Studio.",
                  });
              }}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left hover:bg-paper"
            >
              <span
                className="flex size-7 shrink-0 items-center justify-center rounded-md text-[11px] font-semibold text-white"
                style={{ background: w.colour }}
              >
                {w.name[0]}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium">{w.name}</span>
                <span className="block text-[11px] text-faint">{w.meta}</span>
              </span>
              {w.on && <CheckCircle2 className="size-4 text-cobalt" />}
            </button>
          ))}
          <div className="my-1 h-px bg-line" />
          <MenuAction
            icon={<Plus className="size-3.5" />}
            onClick={() => {
              close();
              notify({
                title: "New workspaces start on a 14-day trial",
                body: "Workspace creation is turned off in this demo.",
              });
            }}
          >
            Create workspace
          </MenuAction>
        </div>
      )}
    </Menu>
  );
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { pendingForMe, assets, collections } = useStore();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const [newCol, setNewCol] = useState(false);
  const [invite, setInvite] = useState(false);

  const nav: NavItem[] = [
    { to: "/app/dashboard", label: "Dashboard", icon: LayoutGrid },
    {
      to: "/app/library",
      label: "Libraries",
      icon: Library,
      match: (p, s) => p.startsWith("/app/library") && s.get("type") !== "brand",
    },
    { to: "/app/collections", label: "Collections", icon: Layers },
    {
      to: "/app/library?type=brand",
      label: "Brand Assets",
      icon: Shapes,
      match: (p, s) => p === "/app/library" && s.get("type") === "brand",
    },
    { to: "/app/projects", label: "Projects", icon: FolderKanban },
    { to: "/app/approvals", label: "Approvals", icon: CheckCircle2, badge: pendingForMe },
    { to: "/app/portals", label: "Shared Portals", icon: Globe2 },
    { to: "/app/templates", label: "Templates", icon: LayoutTemplate },
  ];

  const isActive = (item: NavItem) =>
    item.match ? item.match(pathname, params) : pathname.startsWith(item.to);
  const activeCollection =
    pathname === "/app/library"
      ? params.get("collection")
      : pathname.startsWith("/app/collections/")
        ? pathname.split("/")[3]
        : null;

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-line px-4">
        <Link to="/" title="Back to the CHROMA website" className="shrink-0">
          <LogoMark size={22} />
        </Link>
        <WorkspaceSwitcher />
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Workspace">
        <ul className="space-y-0.5">
          {nav.map((item) => {
            const active = isActive(item);
            return (
              <li key={item.label}>
                <Link
                  to={item.to}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-[13px] transition-colors ${active ? "bg-surface font-medium text-ink shadow-[0_1px_2px_rgba(22,23,27,0.06)] ring-1 ring-line" : "text-ink-3 hover:bg-ink/[0.04] hover:text-ink"}`}
                >
                  <item.icon
                    className={`size-4 ${active ? "text-cobalt" : "text-mute"}`}
                    strokeWidth={1.75}
                  />
                  <span className="flex-1">{item.label}</span>
                  {!!item.badge && (
                    <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-clay px-1 text-[10.5px] font-semibold text-white">
                      {item.badge}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-7 flex items-center justify-between px-2.5">
          <span className="font-mono text-[10.5px] tracking-[0.12em] text-faint uppercase">
            Collections
          </span>
          <IconButton label="New collection" className="size-6" onClick={() => setNewCol(true)}>
            <Plus className="size-3.5" />
          </IconButton>
        </div>
        <ul className="mt-1.5 space-y-0.5">
          {collections.map((c) => {
            const count = assets.filter((a) => a.collection === c.id).length;
            const active = activeCollection === c.id;
            return (
              <li key={c.id}>
                <Link
                  to={`/app/library?collection=${c.id}`}
                  onClick={onNavigate}
                  className={`flex h-8 items-center gap-2.5 rounded-lg px-2.5 text-[12.5px] transition-colors ${active ? "bg-ink/[0.05] font-medium text-ink" : "text-ink-3 hover:bg-ink/[0.04] hover:text-ink"}`}
                >
                  <span
                    className="size-2 shrink-0 rounded-[3px]"
                    style={{ background: c.colour }}
                  />
                  <span className="min-w-0 flex-1 truncate">{c.name}</span>
                  <span className="font-mono text-[10.5px] text-faint">{count}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="shrink-0 space-y-3 border-t border-line p-3">
        <div className="rounded-xl bg-surface p-3 ring-1 ring-line">
          <div className="flex items-center justify-between text-[11.5px]">
            <span className="font-medium">Storage</span>
            <span className="font-mono text-[10.5px] text-faint">1.24 of 2 TB</span>
          </div>
          <div className="mt-2 flex h-1.5 overflow-hidden rounded-full bg-slate">
            <span className="w-[38%] bg-cobalt" />
            <span className="w-[16%] bg-clay" />
            <span className="w-[8%] bg-amber" />
          </div>
          <div className="mt-2 flex gap-3 text-[10.5px] text-mute">
            <span className="flex items-center gap-1">
              <i className="size-1.5 rounded-full bg-cobalt" />
              Images
            </span>
            <span className="flex items-center gap-1">
              <i className="size-1.5 rounded-full bg-clay" />
              Video
            </span>
            <span className="flex items-center gap-1">
              <i className="size-1.5 rounded-full bg-amber" />
              Docs
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2.5 px-1">
          <Avatar person={people[ME]} size={30} />
          <div className="min-w-0 flex-1">
            <div className="truncate text-[12.5px] font-medium">{people[ME].name}</div>
            <div className="text-[11px] text-faint">{roles[ME]}</div>
          </div>
          <IconButton label="Invite teammates" onClick={() => setInvite(true)}>
            <UserPlus className="size-4" strokeWidth={1.75} />
          </IconButton>
        </div>
      </div>

      <NewCollectionDialog
        open={newCol}
        onClose={() => {
          setNewCol(false);
          onNavigate?.();
        }}
      />
      <InviteDialog open={invite} onClose={() => setInvite(false)} />
    </div>
  );
}

const notifications: {
  id: string;
  who: PersonKey;
  text: string;
  when: string;
  to: string;
  icon: typeof Bell;
}[] = [
  {
    id: "n1",
    who: "mara",
    text: "approved Look07 v3",
    when: "2h",
    to: "/app/library/aur-look07",
    icon: CheckCircle2,
  },
  {
    id: "n2",
    who: "daniel",
    text: "commented on Serum_Hero_Sage",
    when: "1h",
    to: "/app/library/hal-serum",
    icon: MessageSquare,
  },
  {
    id: "n3",
    who: "ruth",
    text: "requested your review on Casa_Arco_07",
    when: "5h",
    to: "/app/approvals?request=ap-3",
    icon: Bell,
  },
];

const shortcuts: [string[], string][] = [
  [["⌘", "K"], "Search the library"],
  [["Esc"], "Close a panel or clear selection"],
  [["↵"], "Open the focused asset"],
  [["Space"], "Preview the focused asset"],
  [["⌘", "↵"], "Send a comment"],
];

function Topbar({ onMenu }: { onMenu: () => void }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { pathname } = useLocation();
  const { notify, resetDemo } = useStore();
  const [q, setQ] = useState(pathname === "/app/library" ? (params.get("q") ?? "") : "");
  const [unread, setUnread] = useState<string[]>(notifications.map((n) => n.id));
  const [showKeys, setShowKeys] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (pathname === "/app/library") setQ(params.get("q") ?? "");
  }, [pathname, params]);

  const submit = (value: string) => {
    const next = new URLSearchParams(pathname === "/app/library" ? params : undefined);
    if (value.trim()) next.set("q", value.trim());
    else next.delete("q");
    navigate(`/app/library?${next.toString()}`, { replace: pathname === "/app/library" });
  };

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-line bg-paper/80 px-4 backdrop-blur-xl md:px-5">
      <IconButton label="Open navigation" className="lg:hidden" onClick={onMenu}>
        <MenuIcon className="size-4.5" strokeWidth={1.75} />
      </IconButton>

      <form
        role="search"
        className="flex h-9 w-full max-w-[460px] min-w-0 items-center gap-2 rounded-lg bg-surface px-3 ring-1 ring-line transition-shadow focus-within:ring-ink/30"
        onSubmit={(e) => {
          e.preventDefault();
          submit(q);
        }}
      >
        <Search className="size-4 shrink-0 text-mute" strokeWidth={1.75} />
        <input
          ref={input}
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            if (pathname === "/app/library") submit(e.target.value);
          }}
          placeholder="Search assets, tags, colours, people…"
          aria-label="Search assets"
          className="min-w-0 flex-1 bg-transparent text-[13px] placeholder:text-faint focus:outline-none"
        />
        {q ? (
          <IconButton
            label="Clear search"
            className="-mr-1.5 size-6"
            onClick={() => {
              setQ("");
              submit("");
            }}
          >
            <X className="size-3.5" />
          </IconButton>
        ) : (
          <span className="hidden items-center gap-0.5 sm:flex">
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </span>
        )}
      </form>

      <div className="ml-auto flex items-center gap-1">
        <Menu
          align="right"
          width={280}
          trigger={({ toggle, open }) => (
            <IconButton
              label="Help"
              active={open}
              onClick={toggle}
              className="hidden sm:inline-flex"
            >
              <HelpCircle className="size-4.5" strokeWidth={1.75} />
            </IconButton>
          )}
        >
          {(close) => (
            <div>
              <div className="px-2.5 pt-1.5 pb-2 text-[13px] font-semibold">Help</div>
              <MenuAction
                icon={<Keyboard className="size-3.5" />}
                onClick={() => setShowKeys((v) => !v)}
                hint={showKeys ? "Hide" : "Show"}
              >
                Keyboard shortcuts
              </MenuAction>
              {showKeys && (
                <ul className="mx-2.5 mb-1.5 space-y-1.5 rounded-lg bg-paper p-2.5">
                  {shortcuts.map(([keys, label]) => (
                    <li key={label} className="flex items-center justify-between gap-3 text-[12px]">
                      <span className="text-ink-3">{label}</span>
                      <span className="flex gap-0.5">
                        {keys.map((k) => (
                          <Kbd key={k}>{k}</Kbd>
                        ))}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <MenuAction
                icon={<Sparkles className="size-3.5" />}
                onClick={() => {
                  close();
                  navigate("/app/dashboard");
                  notify({
                    title: "Start with what needs you",
                    body: "Your dashboard shows reviews due, active projects and recent activity.",
                  });
                }}
              >
                Where to start
              </MenuAction>
              <MenuAction
                icon={<ArrowLeft className="size-3.5" />}
                onClick={() => {
                  close();
                  navigate("/");
                }}
              >
                Back to the website
              </MenuAction>
              <div className="my-1 h-px bg-line" />
              <a
                href="https://www.upwork.com/freelancers/~016a5a615bec2bf40e?mp_source=share"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[12px] text-mute hover:bg-paper hover:text-ink"
              >
                <span className="flex-1">
                  Concept &amp; design by <span className="font-medium text-ink">Kateryna</span>
                </span>
                <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          )}
        </Menu>
        <Menu
          align="right"
          width={320}
          trigger={({ toggle, open }) => (
            <IconButton label="Notifications" active={open} onClick={toggle} className="relative">
              <Bell className="size-4.5" strokeWidth={1.75} />
              {unread.length > 0 && (
                <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-clay ring-2 ring-paper" />
              )}
            </IconButton>
          )}
        >
          {(close) => (
            <div>
              <div className="flex items-center justify-between px-2.5 pt-1.5 pb-2">
                <span className="text-[13px] font-semibold">Notifications</span>
                <button
                  type="button"
                  onClick={() => setUnread([])}
                  disabled={!unread.length}
                  className="cursor-pointer text-[12px] text-mute hover:text-ink disabled:cursor-default disabled:opacity-50"
                >
                  {unread.length ? "Mark all read" : "All caught up"}
                </button>
              </div>
              {notifications.map((n) => {
                const isUnread = unread.includes(n.id);
                return (
                  <Link
                    key={n.id}
                    to={n.to}
                    onClick={() => {
                      setUnread((u) => u.filter((x) => x !== n.id));
                      close();
                    }}
                    className="flex items-start gap-3 rounded-lg px-2.5 py-2.5 hover:bg-paper"
                  >
                    <Avatar person={people[n.who]} size={28} />
                    <span
                      className={`min-w-0 flex-1 text-[12.5px] leading-snug ${isUnread ? "text-ink-3" : "text-mute"}`}
                    >
                      <span className={`font-medium ${isUnread ? "text-ink" : "text-ink-3"}`}>
                        {people[n.who].name}
                      </span>{" "}
                      {n.text}
                    </span>
                    <span className="flex flex-col items-end gap-1.5">
                      <span className="font-mono text-[10.5px] text-faint">{n.when}</span>
                      {isUnread && <span className="size-1.5 rounded-full bg-cobalt" />}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </Menu>
        <Menu
          align="right"
          width={248}
          trigger={({ toggle, open }) => (
            <button
              type="button"
              onClick={toggle}
              aria-expanded={open}
              aria-label="Account"
              className="ml-1 hidden cursor-pointer rounded-full sm:block"
            >
              <Avatar person={people[ME]} size={28} />
            </button>
          )}
        >
          {(close) => (
            <div>
              <div className="flex items-center gap-2.5 px-2.5 pt-1.5 pb-2.5">
                <Avatar person={people[ME]} size={34} />
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-semibold">{people[ME].name}</div>
                  <div className="truncate text-[11.5px] text-faint">ines@northfold.studio</div>
                </div>
              </div>
              <div className="my-1 h-px bg-line" />
              <MenuAction
                icon={<RotateCcw className="size-3.5" />}
                onClick={() => {
                  close();
                  resetDemo();
                }}
              >
                Reset demo data
              </MenuAction>
              <MenuAction
                icon={<LogOut className="size-3.5" />}
                onClick={() => {
                  close();
                  navigate("/");
                }}
              >
                Sign out
              </MenuAction>
            </div>
          )}
        </Menu>
      </div>
    </header>
  );
}

export default function AppLayout() {
  const [drawer, setDrawer] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setDrawer(false), [pathname]);

  return (
    <div className="flex h-dvh overflow-hidden bg-paper text-ink">
      <aside className="hidden w-[248px] shrink-0 border-r border-line bg-paper-2/60 lg:block">
        <Sidebar />
      </aside>

      {drawer && (
        <div className="fixed inset-0 z-[var(--z-drawer)] lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 cursor-default bg-ink/30 backdrop-blur-[2px]"
            onClick={() => setDrawer(false)}
          />
          <aside className="rise absolute inset-y-0 left-0 w-[280px] bg-paper shadow-float [animation-duration:300ms]">
            <Sidebar onNavigate={() => setDrawer(false)} />
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenu={() => setDrawer(true)} />
        <main className="min-h-0 flex-1 overflow-hidden">
          <Outlet />
        </main>
      </div>
      <ToastHost />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  meta,
  actions,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-line px-4 pt-5 md:px-6 md:pt-6">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pb-4">
        <div className="min-w-0">
          {eyebrow && <div className="mb-2 font-mono text-[11px] text-faint">{eyebrow}</div>}
          <h1 className="font-display text-[24px] leading-tight font-medium tracking-[-0.025em] md:text-[28px]">
            {title}
          </h1>
          {meta && (
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-mute">
              {meta}
            </div>
          )}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
      {children}
    </div>
  );
}
