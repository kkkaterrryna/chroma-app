import { useState, type FormEvent } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Check } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { Container } from "@/components/ui/primitives";
import { useDemo } from "@/components/site/Demo";

type FooterLink = { label: string; to?: string; href?: string; demo?: string };

const columns: { title: string; links: FooterLink[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Dashboard", to: "/app/dashboard" },
      { label: "Libraries", to: "/app/library" },
      { label: "Collections", to: "/app/collections" },
      { label: "Brand Assets", to: "/app/library?type=brand" },
      { label: "Approvals", to: "/app/approvals" },
      { label: "Shared Portals", to: "/app/portals" },
      { label: "Templates", to: "/app/templates" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Creative Studios", to: "/app/projects" },
      { label: "Brand Teams", to: "/app/portals" },
      { label: "Marketing Teams", to: "/app/approvals" },
      { label: "Photographers", to: "/app/library?collection=aurelia" },
      { label: "Enterprise", demo: "Enterprise plan" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "How it works", href: "#how-it-works" },
      { label: "Customer stories", href: "#customers" },
      { label: "Pricing", href: "#pricing" },
      { label: "Book a demo", demo: "" },
      { label: "Contact sales", demo: "Talk to sales" },
    ],
  },
];

const socials = [
  {
    label: "Instagram",
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
      </>
    ),
  },
  {
    label: "LinkedIn",
    path: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
      </>
    ),
  },
  { label: "X", path: <path d="M4 4l16 16M20 4 4 20" /> },
  {
    label: "Dribbble",
    path: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M5 6c4 3 9 4 14 3M3.5 13c5-2 11-1 14 6M9 3.5c3 4 5 10 5.5 17" />
      </>
    ),
  },
];

const linkCls =
  "inline-block cursor-pointer py-1.5 text-left text-[14px] text-mute transition-colors hover:text-ink lg:py-0";

export default function Footer() {
  const { openDemo } = useDemo();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const subscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setState("error");
      return;
    }
    setState("done");
  };

  return (
    <footer className="overflow-hidden border-t border-line bg-paper-2/60 pt-14 md:pt-20">
      <Container>
        <div className="grid grid-cols-1 gap-12 xl:grid-cols-12 xl:gap-8">
          <div className="xl:col-span-5">
            <Logo />
            <p className="mt-5 max-w-[300px] text-[15px] leading-[1.6] text-mute">
              Organise creative work beautifully. The asset workspace for studios and brand teams.
            </p>
            {state === "done" ? (
              <div className="pop mt-8 flex max-w-[340px] items-center gap-3 rounded-2xl bg-surface p-3 ring-1 ring-line">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-moss-soft text-moss">
                  <Check className="size-4" strokeWidth={2.5} />
                </span>
                <span className="text-[13.5px] leading-snug text-ink-3">
                  You're subscribed. The next Journal lands in{" "}
                  <span className="font-medium text-ink">{email.trim()}</span>.
                </span>
              </div>
            ) : (
              <form className="mt-8 max-w-[340px]" onSubmit={subscribe} noValidate>
                <label
                  htmlFor="footer-email"
                  className="font-mono text-[11px] tracking-[0.12em] text-faint uppercase"
                >
                  The CHROMA Journal — monthly
                </label>
                <div
                  className={`mt-3 flex items-center gap-2 rounded-full bg-surface p-1 ring-1 focus-within:ring-ink/30 ${state === "error" ? "ring-clay" : "ring-line"}`}
                >
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (state === "error") setState("idle");
                    }}
                    aria-invalid={state === "error"}
                    placeholder="Email address"
                    className="h-9 min-w-0 flex-1 bg-transparent px-4 text-[14px] placeholder:text-faint focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-9 cursor-pointer rounded-full bg-ink px-4 text-[13.5px] font-medium text-surface hover:bg-ink-3"
                  >
                    Subscribe
                  </button>
                </div>
                {state === "error" && (
                  <p className="mt-2 pl-4 text-[12px] text-clay">Enter a valid email address.</p>
                )}
              </form>
            )}
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:col-span-7">
            {columns.map((c) => (
              <div key={c.title}>
                <h4 className="text-[13.5px] font-medium text-ink">{c.title}</h4>
                <ul className="mt-4 space-y-1 lg:mt-5 lg:space-y-3">
                  {c.links.map((l) => (
                    <li key={l.label}>
                      {l.to ? (
                        <Link to={l.to} className={linkCls}>
                          {l.label}
                        </Link>
                      ) : l.href ? (
                        <a href={l.href} className={linkCls}>
                          {l.label}
                        </a>
                      ) : (
                        <button
                          type="button"
                          className={linkCls}
                          onClick={() => openDemo(l.demo || undefined)}
                        >
                          {l.label}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 md:mt-20 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-mute">
            <a
              href="https://www.upwork.com/freelancers/~016a5a615bec2bf40e?mp_source=share"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 text-ink-3 transition-colors hover:text-ink"
            >
              Concept &amp; design by <span className="font-medium text-ink">Kateryna</span>
              <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <span>© 2026 CHROMA — product concept</span>
            <span className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-moss" /> All systems operational
            </span>
            <span>SOC 2 Type II · GDPR</span>
          </div>
          <div className="-ml-2 flex items-center gap-1 md:ml-0" aria-hidden="true">
            {socials.map((s) => (
              <span
                key={s.label}
                title={s.label}
                className="flex size-9 items-center justify-center rounded-full text-faint"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="size-[18px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {s.path}
                </svg>
              </span>
            ))}
          </div>
        </div>
      </Container>

      {/* Oversized wordmark, cropped by the page edge */}
      <div className="mt-8 flex justify-center select-none md:mt-10" aria-hidden="true">
        <span
          className="translate-y-[22%] font-display text-[clamp(84px,20.5vw,300px)] leading-[0.8] font-semibold tracking-[0.06em] text-sand"
          style={{ fontStretch: "92%" }}
        >
          CHROMA
        </span>
      </div>
    </footer>
  );
}
