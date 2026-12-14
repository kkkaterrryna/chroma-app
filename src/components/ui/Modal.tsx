import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

/**
 * Accessible dialog: portal, backdrop click and Escape to close, scroll lock,
 * and focus moved into the panel on open and back to the trigger on close.
 */
export default function Modal({
  open,
  onClose,
  title,
  description,
  children,
  width = 480,
  footer,
}: {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  width?: number;
  footer?: ReactNode;
}) {
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const focusable = panel.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    // Focus the first field, or the panel itself.
    requestAnimationFrame(() => {
      const target =
        panel.current?.querySelector<HTMLElement>("[autofocus], input, textarea") ?? panel.current;
      target?.focus();
    });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[var(--z-modal)] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close dialog"
        tabIndex={-1}
        onClick={onClose}
        className="fade absolute inset-0 cursor-default bg-ink/35 backdrop-blur-[3px]"
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        tabIndex={-1}
        className="pop relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[22px] bg-surface text-ink shadow-float ring-1 ring-line focus:outline-none sm:rounded-[22px]"
        style={{ maxWidth: width }}
      >
        <div className="flex items-start gap-4 px-6 pt-6 pb-4">
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-[21px] leading-tight font-medium tracking-[-0.02em]">
              {title}
            </h2>
            {description && (
              <p className="mt-1.5 text-[13.5px] leading-[1.55] text-mute">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mt-1 -mr-2 flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-mute transition-colors hover:bg-ink/[0.05] hover:text-ink"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-6">{children}</div>
        {footer && (
          <div className="flex shrink-0 items-center justify-end gap-2 border-t border-line bg-paper/60 px-6 py-3.5">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

export function FieldLabel({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-[12.5px] font-medium text-ink-2">
      {children}
    </label>
  );
}

export const inputClass =
  "h-10 w-full rounded-lg bg-paper px-3 text-[13.5px] ring-1 ring-line transition-shadow placeholder:text-faint focus:ring-ink/35 focus:outline-none aria-[invalid=true]:ring-clay";
