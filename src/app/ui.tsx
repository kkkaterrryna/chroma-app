import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AlertTriangle, Check, CheckCircle2, Info, X } from "lucide-react";
import { useStore } from "./store";

export function IconButton({
  label,
  className = "",
  active = false,
  children,
  ...rest
}: ComponentProps<"button"> & { label: string; active?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-ink-3 transition-colors hover:bg-ink/[0.05] hover:text-ink disabled:pointer-events-none disabled:opacity-40 ${active ? "bg-ink/[0.06] text-ink" : ""} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

type AppButtonVariant = "primary" | "secondary" | "ghost" | "accent" | "danger";
const appButton: Record<AppButtonVariant, string> = {
  primary: "bg-ink text-surface hover:bg-ink-3",
  accent: "bg-cobalt text-white hover:bg-cobalt-deep",
  secondary: "bg-surface text-ink ring-1 ring-line-strong hover:bg-white hover:ring-ink/25",
  ghost: "text-ink-3 hover:bg-ink/[0.05] hover:text-ink",
  danger: "bg-surface text-clay ring-1 ring-clay/40 hover:bg-clay-soft",
};

export function AppButton({
  variant = "secondary",
  size = "md",
  className = "",
  children,
  ...rest
}: ComponentProps<"button"> & { variant?: AppButtonVariant; size?: "sm" | "md" }) {
  return (
    <button
      type="button"
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg font-medium whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${size === "sm" ? "h-8 px-3 text-[12.5px]" : "h-9 px-3.5 text-[13px]"} ${appButton[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  size = "md",
  label,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: ReactNode; title?: string }[];
  size?: "sm" | "md";
  label: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="inline-flex shrink-0 items-center rounded-lg bg-slate p-0.5 ring-1 ring-line"
    >
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            title={o.title}
            onClick={() => onChange(o.value)}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md font-medium whitespace-nowrap transition-all ${size === "sm" ? "h-7 px-2 text-[12px]" : "h-8 px-3 text-[12.5px]"} ${on ? "bg-surface text-ink shadow-[0_1px_2px_rgba(22,23,27,0.12)]" : "text-mute hover:text-ink"}`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-5 w-9 shrink-0 cursor-pointer rounded-full transition-colors ${checked ? "bg-cobalt" : "bg-slate-3"}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 size-4 rounded-full bg-white shadow-sm transition-transform ${checked ? "translate-x-4" : ""}`}
      />
    </button>
  );
}

export function Checkbox({
  checked,
  onChange,
  label,
  className = "",
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onChange();
      }}
      className={`flex size-[18px] shrink-0 cursor-pointer items-center justify-center rounded-[5px] transition-colors ${checked ? "bg-cobalt text-white" : "bg-surface/90 ring-1 ring-ink/25 backdrop-blur hover:ring-ink/50"} ${className}`}
    >
      {checked && <Check className="size-3" strokeWidth={3} />}
    </button>
  );
}

/**
 * Popover menu rendered in a portal with fixed positioning, so it is never
 * clipped by scrolling toolbars or hidden under later stacking contexts.
 */
export function Menu({
  trigger,
  children,
  align = "left",
  width = 220,
  placement = "bottom",
}: {
  trigger: (props: { open: boolean; toggle: () => void }) => ReactNode;
  children: (close: () => void) => ReactNode;
  align?: "left" | "right";
  width?: number;
  placement?: "bottom" | "top";
}) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{
    top?: number;
    bottom?: number;
    left: number;
    maxHeight: number;
  } | null>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const pop = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const r = anchor.current?.getBoundingClientRect();
      if (!r) return;
      const raw = align === "right" ? r.right - width : r.left;
      const left = Math.max(8, Math.min(raw, window.innerWidth - width - 8));
      if (placement === "top") {
        const bottom = window.innerHeight - r.top + 6;
        setPos({ bottom, left, maxHeight: r.top - 18 });
      } else {
        const top = r.bottom + 6;
        setPos({ top, left, maxHeight: window.innerHeight - top - 12 });
      }
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, align, width, placement]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!anchor.current?.contains(t) && !pop.current?.contains(t)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={anchor} className="relative shrink-0">
      {trigger({ open, toggle: () => setOpen((v) => !v) })}
      {open &&
        pos &&
        createPortal(
          <div
            ref={pop}
            role="menu"
            className="fixed z-[var(--z-popover)] overflow-y-auto rounded-xl bg-surface p-1.5 text-ink shadow-float ring-1 ring-line"
            style={{
              top: pos.top,
              bottom: pos.bottom,
              left: pos.left,
              width,
              maxHeight: pos.maxHeight,
            }}
          >
            {children(() => setOpen(false))}
          </div>,
          document.body,
        )}
    </div>
  );
}

export function MenuItem({
  children,
  onClick,
  selected,
  hint,
}: {
  children: ReactNode;
  onClick: () => void;
  selected?: boolean;
  hint?: ReactNode;
}) {
  return (
    <button
      type="button"
      role="menuitemcheckbox"
      aria-checked={selected}
      onClick={onClick}
      className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] text-ink-2 transition-colors hover:bg-paper"
    >
      <span
        className={`flex size-4 shrink-0 items-center justify-center rounded-[4px] ${selected ? "bg-ink text-white" : "ring-1 ring-line-strong"}`}
      >
        {selected && <Check className="size-2.5" strokeWidth={3} />}
      </span>
      <span className="flex min-w-0 flex-1 items-center gap-2">{children}</span>
      {hint && <span className="font-mono text-[10.5px] text-faint">{hint}</span>}
    </button>
  );
}

/** Plain action row for menus (no checkbox). */
export function MenuAction({
  icon,
  children,
  onClick,
  hint,
  tone = "default",
}: {
  icon?: ReactNode;
  children: ReactNode;
  onClick: () => void;
  hint?: ReactNode;
  tone?: "default" | "danger";
}) {
  return (
    <button
      type="button"
      role="menuitem"
      onClick={onClick}
      className={`flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors hover:bg-paper ${tone === "danger" ? "text-clay" : "text-ink-2"}`}
    >
      {icon && <span className="flex size-4 shrink-0 items-center justify-center">{icon}</span>}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {hint && <span className="font-mono text-[10.5px] text-faint">{hint}</span>}
    </button>
  );
}

export function Tabs<T extends string>({
  value,
  onChange,
  tabs,
  className = "",
}: {
  value: T;
  onChange: (v: T) => void;
  tabs: { value: T; label: string; count?: number }[];
  className?: string;
}) {
  return (
    <div
      role="tablist"
      className={`flex items-center gap-5 overflow-x-auto shadow-[inset_0_-1px_0_var(--color-line)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
    >
      {tabs.map((t) => {
        const on = t.value === value;
        return (
          <button
            key={t.value}
            role="tab"
            type="button"
            aria-selected={on}
            onClick={() => onChange(t.value)}
            className={`flex shrink-0 cursor-pointer items-center gap-1.5 border-b-2 pb-2.5 text-[13px] font-medium whitespace-nowrap transition-colors ${on ? "border-ink text-ink" : "border-transparent text-mute hover:text-ink"}`}
          >
            {t.label}
            {t.count !== undefined && (
              <span
                className={`rounded-full px-1.5 font-mono text-[10.5px] ${on ? "bg-ink text-surface" : "bg-slate text-mute"}`}
              >
                {t.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded-[5px] bg-surface px-1 font-mono text-[10.5px] text-faint ring-1 ring-line">
      {children}
    </kbd>
  );
}

export function EmptyState({
  icon,
  title,
  body,
  action,
}: {
  icon: ReactNode;
  title: string;
  body: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-20 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-surface text-ink-3 ring-1 ring-line">
        {icon}
      </span>
      <h3 className="mt-5 font-display text-[20px] font-medium tracking-[-0.02em]">{title}</h3>
      <p className="mt-2 max-w-[360px] text-[14px] leading-[1.55] text-mute">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function MetaRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 last:border-0">
      <dt className="shrink-0 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
        {label}
      </dt>
      <dd className="min-w-0 text-right text-[12.5px] text-ink-2">{children}</dd>
    </div>
  );
}

const toneIcon = {
  default: <Info className="size-4 text-cobalt" />,
  success: <CheckCircle2 className="size-4 text-moss" />,
  warning: <AlertTriangle className="size-4 text-clay" />,
};

export function ToastHost() {
  const { toasts, dismiss } = useStore();
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed top-[68px] right-4 z-[var(--z-toast)] flex w-[min(360px,calc(100vw-2rem))] flex-col gap-2"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="rise pointer-events-auto flex items-start gap-3 rounded-xl bg-surface p-3.5 shadow-float ring-1 ring-line [animation-duration:400ms]"
        >
          <span className="mt-0.5">{toneIcon[t.tone ?? "default"]}</span>
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-semibold text-ink">{t.title}</div>
            {t.body && (
              <div className="mt-0.5 text-[12.5px] leading-snug break-words text-mute">
                {t.body}
              </div>
            )}
          </div>
          <IconButton label="Dismiss" className="-mt-1 -mr-1 size-7" onClick={() => dismiss(t.id)}>
            <X className="size-3.5" />
          </IconButton>
        </div>
      ))}
    </div>
  );
}

/** Percentage bar used for project progress and similar. */
export function Progress({ value, tone = "bg-cobalt" }: { value: number; tone?: string }) {
  return (
    <div className="h-1.5 overflow-hidden rounded-full bg-slate">
      <div
        className={`h-full rounded-full transition-[width] duration-500 ${tone}`}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}
