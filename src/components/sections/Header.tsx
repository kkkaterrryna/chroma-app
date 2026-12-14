import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Globe2,
  History,
  Layers,
  Menu,
  X,
  LayoutTemplate,
  Library,
  Search,
  Shapes,
  FolderKanban,
} from "lucide-react";
import Logo from "@/components/brand/Logo";
import { Button, Container } from "@/components/ui/primitives";
import { useDemo } from "@/components/site/Demo";

const productMenu = [
  { icon: Library, title: "Libraries", desc: "Every file, one searchable home", to: "/app/library" },
  { icon: Layers, title: "Collections", desc: "Smart sets and moodboards", to: "/app/collections" },
  {
    icon: Shapes,
    title: "Brand Assets",
    desc: "Logos, colour, type, guidelines",
    to: "/app/library?type=brand",
  },
  {
    icon: CheckCircle2,
    title: "Approvals",
    desc: "Reviews with a clear paper trail",
    to: "/app/approvals",
  },
  { icon: Globe2, title: "Shared Portals", desc: "Branded hubs for clients", to: "/app/portals" },
  {
    icon: FolderKanban,
    title: "Projects",
    desc: "Briefs, milestones and teams",
    to: "/app/projects",
  },
  {
    icon: LayoutTemplate,
    title: "Templates",
    desc: "Reusable project structures",
    to: "/app/templates",
  },
  {
    icon: Search,
    title: "Search & Filters",
    desc: "Find by colour, rights, person",
    to: "/app/library?q=campaign",
  },
  {
    icon: History,
    title: "Version History",
    desc: "Every change, recoverable",
    to: "/app/library/hal-serum",
  },
];

const links = [
  { label: "Product", href: "#product", menu: true },
  { label: "Solutions", href: "#solutions" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Customers", href: "#customers" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { openDemo } = useDemo();

  // Lock page scroll while the mobile menu is open; close it if the viewport grows to desktop.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    mq.addEventListener("change", onChange);
    window.addEventListener("keydown", onKey);
    return () => {
      mq.removeEventListener("change", onChange);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background,box-shadow] duration-300 ${open ? "bg-paper shadow-[0_1px_0_var(--color-line)]" : scrolled ? "bg-paper/80 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl" : "bg-transparent"}`}
    >
      <Container className="flex h-16 items-center lg:h-[72px]">
        <a href="#top" className="shrink-0" aria-label="CHROMA home">
          <Logo />
        </a>

        <nav className="ml-8 hidden items-center gap-0.5 lg:flex xl:ml-14 xl:gap-1">
          {links.map((l) => (
            <div key={l.label} className="group relative">
              <a
                href={l.href}
                className="flex h-9 items-center gap-1 rounded-full px-3 text-[14px] whitespace-nowrap text-ink-3 transition-colors hover:bg-ink/[0.04] hover:text-ink xl:px-3.5"
              >
                {l.label}
                {l.menu && (
                  <ChevronDown
                    className="size-3.5 text-faint transition-transform group-focus-within:rotate-180 group-hover:rotate-180"
                    strokeWidth={2}
                  />
                )}
              </a>
              {l.menu && (
                <div className="invisible absolute top-full left-0 pt-3 opacity-0 transition-all duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <div className="grid w-[640px] grid-cols-[1fr_200px] gap-2 rounded-2xl bg-surface p-2 shadow-float ring-1 ring-line">
                    <div className="grid grid-cols-2 gap-0.5 p-1">
                      {productMenu.map(({ icon: Icon, title, desc, to }) => (
                        <Link
                          key={title}
                          to={to}
                          className="flex gap-3 rounded-xl p-2.5 transition-colors hover:bg-paper"
                        >
                          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-paper-2 text-ink-2 ring-1 ring-line">
                            <Icon className="size-4" strokeWidth={1.75} />
                          </span>
                          <span>
                            <span className="block text-[13.5px] font-medium text-ink">
                              {title}
                            </span>
                            <span className="block text-[12px] text-mute">{desc}</span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <Link
                      to="/app/portals"
                      className="group/new flex flex-col justify-between rounded-xl bg-ink p-4 text-surface"
                    >
                      <span className="font-mono text-[10.5px] tracking-[0.12em] text-white/50 uppercase">
                        What's new
                      </span>
                      <span>
                        <span className="block font-display text-[19px] leading-tight font-medium">
                          Shared Portals 2.0
                        </span>
                        <span className="mt-1.5 block text-[12.5px] leading-snug text-white/60">
                          Custom domains, download analytics and expiring links.
                        </span>
                        <span className="mt-3 flex items-center gap-1 text-[12.5px] font-medium">
                          Try the portal editor{" "}
                          <ArrowUpRight className="size-3.5 transition-transform group-hover/new:translate-x-0.5 group-hover/new:-translate-y-0.5" />
                        </span>
                      </span>
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            to="/app/dashboard"
            className="hidden px-3 py-2 text-[14px] whitespace-nowrap text-ink-3 transition-colors hover:text-ink md:block"
          >
            Log in
          </Link>
          <span className="hidden md:block">
            <Button variant="secondary" size="sm" onClick={() => openDemo()}>
              Book a demo
            </Button>
          </span>
          <Button size="sm" href="/app/dashboard">
            Start free
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="-mr-2 ml-1 flex size-10 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-ink/[0.05] lg:hidden"
          >
            {open ? (
              <X className="size-5" strokeWidth={1.75} />
            ) : (
              <Menu className="size-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </Container>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto bg-paper lg:hidden"
        >
          <Container className="flex min-h-full flex-col pt-4 pb-8">
            <p className="font-mono text-[11px] tracking-[0.14em] text-faint uppercase">Product</p>
            <div className="mt-3 grid gap-1 sm:grid-cols-2">
              {productMenu.map(({ icon: Icon, title, desc, to }) => (
                <Link
                  key={title}
                  to={to}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 rounded-xl py-2.5 transition-colors hover:bg-surface sm:px-2.5"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface text-ink-2 ring-1 ring-line">
                    <Icon className="size-4" strokeWidth={1.75} />
                  </span>
                  <span>
                    <span className="block text-[14.5px] font-medium text-ink">{title}</span>
                    <span className="block text-[12.5px] text-mute">{desc}</span>
                  </span>
                </Link>
              ))}
            </div>

            <nav className="mt-6 border-t border-line">
              {links.slice(1).map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-line py-4 font-display text-[22px] font-medium tracking-[-0.02em]"
                >
                  {l.label}
                  <ArrowUpRight className="size-4.5 text-faint" />
                </a>
              ))}
            </nav>

            <div className="mt-auto grid gap-2 pt-10">
              <Button size="lg" arrow className="w-full" href="/app/dashboard">
                Start free
              </Button>
              <Button
                size="lg"
                variant="secondary"
                className="w-full"
                onClick={() => {
                  setOpen(false);
                  openDemo();
                }}
              >
                Book a demo
              </Button>
              <Link to="/app/dashboard" className="py-3 text-center text-[14.5px] text-ink-3">
                Log in
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
