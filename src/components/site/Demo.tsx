import { createContext, useCallback, useContext, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight, CalendarCheck2 } from "lucide-react";
import Modal, { FieldLabel, inputClass } from "@/components/ui/Modal";
import { Avatar } from "@/components/ui/primitives";
import { people } from "@/data/media";

type DemoContext = { openDemo: (topic?: string) => void };
const Ctx = createContext<DemoContext>({ openDemo: () => {} });

export const useDemo = () => useContext(Ctx);

const sizes = ["1–10", "11–50", "51–200", "200+"];
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

/** Owns the "Book a demo" dialog so any button on the marketing site can open it. */
export function DemoProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<string | undefined>();
  const openDemo = useCallback((t?: string) => {
    setTopic(t);
    setOpen(true);
  }, []);

  return (
    <Ctx.Provider value={{ openDemo }}>
      {children}
      {open && <DemoDialog topic={topic} onClose={() => setOpen(false)} />}
    </Ctx.Provider>
  );
}

function DemoDialog({ topic, onClose }: { topic?: string; onClose: () => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [size, setSize] = useState(sizes[1]);
  const [note, setNote] = useState(topic ?? "");
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!name.trim() || !emailOk(email)) return;
    setSent(true);
  };

  if (sent) {
    return (
      <Modal open onClose={onClose} title="You're booked in." width={460}>
        <div className="rounded-2xl bg-paper p-5 ring-1 ring-line">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-full bg-moss-soft text-moss">
              <CalendarCheck2 className="size-5" />
            </span>
            <div className="text-[13.5px] leading-snug">
              Thanks, <span className="font-medium">{name.trim().split(" ")[0]}</span>. We'll send
              a few time slots to <span className="font-medium">{email.trim()}</span> within one
              business day.
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3 border-t border-line pt-4">
            <Avatar person={people.mara} size={32} />
            <div className="text-[12.5px] text-mute">
              <span className="font-medium text-ink">Mara Lindqvist</span> will walk your team
              through CHROMA with your own files.
            </div>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link
            to="/app/dashboard"
            onClick={onClose}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-[13.5px] font-medium text-surface hover:bg-ink-3"
          >
            Explore the product now <ArrowRight className="size-4" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 cursor-pointer items-center rounded-full px-4 text-[13.5px] font-medium text-ink-3 ring-1 ring-line-strong hover:bg-white"
          >
            Close
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      open
      onClose={onClose}
      width={520}
      title="Book a 30-minute demo"
      description="See CHROMA with your own files. We'll tailor the walkthrough to how your team works."
    >
      <form id="demo-form" onSubmit={submit} noValidate className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <FieldLabel htmlFor="demo-name">Full name</FieldLabel>
            <input
              id="demo-name"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={tried && !name.trim()}
              placeholder="Alex Rivera"
              className={inputClass}
            />
          </div>
          <div>
            <FieldLabel htmlFor="demo-email">Work email</FieldLabel>
            <input
              id="demo-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={tried && !emailOk(email)}
              placeholder="alex@studio.com"
              className={inputClass}
            />
          </div>
        </div>
        {tried && (!name.trim() || !emailOk(email)) && (
          <p className="-mt-2 text-[12px] text-clay">
            Add your name and a valid work email so we can reach you.
          </p>
        )}
        <div>
          <FieldLabel htmlFor="demo-company">Company</FieldLabel>
          <input
            id="demo-company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Studio or brand name"
            className={inputClass}
          />
        </div>
        <div>
          <span className="mb-1.5 block text-[12.5px] font-medium text-ink-2">Team size</span>
          <div className="grid grid-cols-4 gap-1.5" role="radiogroup" aria-label="Team size">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={size === s}
                onClick={() => setSize(s)}
                className={`h-9 cursor-pointer rounded-lg text-[13px] font-medium transition-colors ${size === s ? "bg-ink text-surface" : "bg-paper text-ink-3 ring-1 ring-line hover:ring-line-strong"}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        <div>
          <FieldLabel htmlFor="demo-note">What would you like to see?</FieldLabel>
          <textarea
            id="demo-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. client approvals, brand portals, migrating from Dropbox…"
            className="w-full resize-none rounded-lg bg-paper p-3 text-[13.5px] ring-1 ring-line placeholder:text-faint focus:ring-ink/35 focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-ink text-[14.5px] font-medium text-surface transition-colors hover:bg-ink-3"
        >
          Request a demo <ArrowRight className="size-4" />
        </button>
        <p className="text-center font-mono text-[11px] text-faint">
          No sales pressure · Usually within one business day
        </p>
      </form>
    </Modal>
  );
}
