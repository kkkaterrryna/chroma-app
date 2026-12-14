import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ComponentProps,
  type ReactNode,
} from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import type { Person } from "@/data/media";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1312px] px-5 md:px-8 ${className}`}>{children}</div>
  );
}

/** Fades content up once it scrolls into view. */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "is-in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

type ButtonVariant = "primary" | "secondary" | "ghost" | "light" | "outline-light";
type ButtonSize = "sm" | "md" | "lg";

const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-surface hover:bg-ink-3 shadow-[0_1px_0_rgba(255,255,255,0.12)_inset,0_1px_2px_rgba(22,23,27,0.2)]",
  secondary: "bg-surface text-ink ring-1 ring-line-strong hover:ring-ink/30 hover:bg-white",
  ghost: "text-ink-2 hover:text-ink hover:bg-ink/[0.04]",
  light: "bg-surface text-ink hover:bg-white",
  "outline-light": "text-surface ring-1 ring-white/25 hover:ring-white/50 hover:bg-white/[0.04]",
};

const buttonSizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-[13.5px] gap-1.5",
  md: "h-11 px-5 text-[14.5px] gap-2",
  lg: "h-12 px-6 text-[15px] gap-2",
};

/**
 * Pill button. Internal routes ("/…") navigate client-side, anchors ("#…") scroll,
 * and without an href it renders a real <button> for actions such as opening a dialog.
 */
export function Button({
  variant = "primary",
  size = "md",
  className = "",
  arrow = false,
  children,
  href,
  onClick,
  ...rest
}: ComponentProps<"a"> & { variant?: ButtonVariant; size?: ButtonSize; arrow?: boolean }) {
  const cls = `group inline-flex cursor-pointer items-center justify-center rounded-full font-medium whitespace-nowrap transition-all duration-200 ${buttonVariants[variant]} ${buttonSizes[size]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
          strokeWidth={1.75}
        />
      )}
    </>
  );
  if (!href) {
    return (
      <button
        type="button"
        className={cls}
        onClick={onClick as unknown as ComponentProps<"button">["onClick"]}
      >
        {content}
      </button>
    );
  }
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={cls} onClick={onClick} {...rest}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} onClick={onClick} {...rest}>
      {content}
    </a>
  );
}

export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-[11.5px] tracking-[0.14em] text-mute uppercase ${className}`}
    >
      <span className="size-1.5 rounded-[2px] bg-cobalt" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={`${align === "center" ? "mx-auto max-w-[760px] text-center" : "max-w-[640px]"} ${className}`}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 font-display text-[34px] leading-[1.04] md:mt-5 md:text-[44px] lg:text-[52px] lg:leading-[1.02] font-medium tracking-[-0.035em] text-ink text-balance">
        {title}
      </h2>
      {lede && (
        <p className="mt-4 text-[16px] leading-[1.6] md:mt-5 md:text-[17.5px] text-mute text-pretty">
          {lede}
        </p>
      )}
    </Reveal>
  );
}

export function Serif({ children }: { children: ReactNode }) {
  return <em className="font-serif font-normal tracking-[-0.01em] italic">{children}</em>;
}

type TagTone = "neutral" | "cobalt" | "moss" | "amber" | "clay" | "outline";
const tagTones: Record<TagTone, string> = {
  neutral: "bg-slate text-ink-3",
  cobalt: "bg-cobalt-soft text-cobalt-deep",
  moss: "bg-moss-soft text-moss",
  amber: "bg-amber-soft text-amber",
  clay: "bg-clay-soft text-clay",
  outline: "ring-1 ring-line-strong text-ink-3 bg-surface",
};

export function Tag({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: TagTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex h-[22px] items-center gap-1 rounded-md px-2 text-[11px] font-medium whitespace-nowrap ${tagTones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export type Status = "approved" | "review" | "changes" | "draft";
const statusMap: Record<Status, { label: string; dot: string; tone: TagTone }> = {
  approved: { label: "Approved", dot: "bg-moss", tone: "moss" },
  review: { label: "In review", dot: "bg-amber", tone: "amber" },
  changes: { label: "Changes", dot: "bg-clay", tone: "clay" },
  draft: { label: "Draft", dot: "bg-faint", tone: "neutral" },
};

export function StatusDot({ status, className = "" }: { status: Status; className?: string }) {
  return (
    <span className={`inline-block size-1.5 rounded-full ${statusMap[status].dot} ${className}`} />
  );
}

export function StatusTag({ status }: { status: Status }) {
  const s = statusMap[status];
  return (
    <Tag tone={s.tone}>
      <StatusDot status={status} />
      {s.label}
    </Tag>
  );
}

export function Avatar({
  person,
  size = 22,
  ring = "ring-surface",
}: {
  person: Person;
  size?: number;
  ring?: string;
}) {
  if (person.photo) {
    return (
      <img
        src={person.photo}
        alt={person.name}
        title={person.name}
        className={`inline-block shrink-0 rounded-full object-cover ring-2 ${ring}`}
        style={{ width: size, height: size }}
      />
    );
  }
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold tracking-[-0.02em] text-ink/80 ring-2 ${ring}`}
      style={{
        width: size,
        height: size,
        background: person.tone,
        fontSize: Math.max(8, size * 0.36),
      }}
      title={person.name}
    >
      {person.initials}
    </span>
  );
}

export function AvatarStack({
  people,
  size = 22,
  ring,
}: {
  people: Person[];
  size?: number;
  ring?: string;
}) {
  return (
    <span className="flex -space-x-1">
      {people.map((p) => (
        <Avatar key={p.initials} person={p} size={size} ring={ring} />
      ))}
    </span>
  );
}

export function FileBadge({ type, className = "" }: { type: string; className?: string }) {
  return (
    <span
      className={`inline-flex h-[18px] items-center rounded-[4px] bg-ink/75 px-1.5 font-mono text-[9.5px] font-medium tracking-[0.06em] text-white backdrop-blur-sm ${className}`}
    >
      {type}
    </span>
  );
}

/** Window frame used for every embedded product surface so previews share one system. */
export function AppWindow({
  children,
  className = "",
  title,
}: {
  children: ReactNode;
  className?: string;
  title?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[18px] bg-surface shadow-window ring-1 ring-ink/[0.07] ${className}`}
    >
      {title && (
        <div className="flex h-9 items-center gap-3 border-b border-line bg-paper-2/60 px-4">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
            <span className="size-2.5 rounded-full bg-line-strong" />
          </div>
          <div className="mx-auto flex h-5.5 items-center rounded-md bg-surface px-3 font-mono text-[10.5px] text-faint ring-1 ring-line">
            {title}
          </div>
          <div className="w-[42px]" />
        </div>
      )}
      {children}
    </div>
  );
}

/**
 * Renders a fixed-width product mockup and scales it down to fit its container.
 * `minScale` keeps small screens legible by cropping the right side instead of shrinking further.
 */
export function Scaled({
  width,
  minScale = 0,
  className = "",
  children,
}: {
  width: number;
  minScale?: number;
  className?: string;
  children: ReactNode;
}) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ scale: number; w: number; h?: number }>({ scale: 1, w: width });

  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const update = () => {
      const available = o.clientWidth;
      const scale = Math.min(1, Math.max(minScale, available / width));
      const w = scale < 1 ? width : available;
      setBox({ scale, w, h: i.offsetHeight * scale });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [width, minScale]);

  return (
    // The inner layer is absolutely positioned so its fixed design width never stretches the layout.
    <div ref={outer} className={`relative w-full ${className}`} style={{ height: box.h }}>
      <div
        ref={inner}
        className="absolute top-0 left-0"
        style={{ width: box.w, transform: `scale(${box.scale})`, transformOrigin: "top left" }}
      >
        {children}
      </div>
    </div>
  );
}
