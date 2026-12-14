import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { ArrowRight, CalendarDays, Folder, Globe2, ListChecks, Users } from "lucide-react";
import Modal, { FieldLabel, inputClass } from "@/components/ui/Modal";
import { AvatarStack } from "@/components/ui/primitives";
import { people } from "@/data/media";
import { PageHeader } from "../AppLayout";
import { templates, type Template } from "../data";
import { useStore } from "../store";
import { AppButton } from "../ui";

const categories = ["All", "Campaign", "Brand", "Product", "Delivery"] as const;
type Category = (typeof categories)[number];

function UseTemplateDialog({
  t,
  start,
  onClose,
}: {
  t: Template;
  start: "preview" | "form";
  onClose: () => void;
}) {
  const { createProject } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState<"preview" | "form">(start);
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const [tried, setTried] = useState(false);
  const perStep = Math.max(1, Math.round(t.durationDays / t.milestones.length));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!name.trim()) return;
    const id = createProject(t.id, name.trim(), client.trim());
    onClose();
    navigate(`/app/projects?project=${id}`);
  };

  return (
    <Modal
      open
      onClose={onClose}
      width={step === "preview" ? 680 : 480}
      title={step === "preview" ? t.name : `New project from “${t.name}”`}
      description={
        step === "preview"
          ? t.description
          : "We'll set up the milestones, a matching collection and the reviewers for you."
      }
      footer={
        step === "preview" ? (
          <>
            <AppButton variant="ghost" onClick={onClose}>
              Close
            </AppButton>
            <AppButton variant="primary" onClick={() => setStep("form")}>
              Use this template <ArrowRight className="size-3.5" />
            </AppButton>
          </>
        ) : (
          <>
            <AppButton variant="ghost" onClick={() => setStep("preview")}>
              Back
            </AppButton>
            <AppButton variant="primary" type="submit" form="use-template">
              Create project
            </AppButton>
          </>
        )
      }
    >
      {step === "preview" ? (
        <div className="space-y-5">
          <div className="relative h-40 overflow-hidden rounded-xl">
            <img src={t.cover} alt="" className="size-full object-cover" />
            <span
              className="absolute inset-0 mix-blend-multiply"
              style={{ background: `${t.accent}33` }}
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <div className="mb-2 flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                <ListChecks className="size-3.5" /> Milestones
              </div>
              <ol className="relative space-y-3 before:absolute before:top-1.5 before:bottom-1.5 before:left-[5px] before:w-px before:bg-line">
                {t.milestones.map((m, i) => (
                  <li key={m} className="relative flex items-center gap-3">
                    <span
                      className="relative z-[1] size-[11px] rounded-full ring-2 ring-surface"
                      style={{ background: i === t.milestones.length - 1 ? t.accent : "#D2CCBF" }}
                    />
                    <span className="flex-1 text-[13px]">{m}</span>
                    <span className="font-mono text-[10.5px] text-faint">
                      day {perStep * (i + 1)}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="space-y-5">
              <div>
                <div className="mb-2 flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                  <Folder className="size-3.5" /> Folder structure
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {t.folders.map((f, i) => (
                    <span
                      key={f}
                      className="inline-flex items-center gap-1.5 rounded-md bg-paper px-2 py-1 text-[12px] text-ink-3 ring-1 ring-line"
                    >
                      <span className="font-mono text-[10px] text-faint">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {f}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                  <Users className="size-3.5" /> Default reviewers
                </div>
                <div className="flex items-center gap-2 text-[12.5px] text-ink-3">
                  <AvatarStack people={t.reviewers.map((k) => people[k])} size={24} />
                  {t.reviewers.map((k) => people[k].name.split(" ")[0]).join(", ")}
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.06em] text-faint uppercase">
                  <Globe2 className="size-3.5" /> Portal sections
                </div>
                <div className="text-[12.5px] text-ink-3">{t.portalSections.join(" · ")}</div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form id="use-template" onSubmit={submit} noValidate className="space-y-4">
          <div>
            <FieldLabel htmlFor="proj-name">Project name</FieldLabel>
            <input
              id="proj-name"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={tried && !name.trim()}
              placeholder={`e.g. Orrery ${t.name}`}
              className={inputClass}
            />
            {tried && !name.trim() && (
              <p className="mt-1.5 text-[12px] text-clay">Name the project to continue.</p>
            )}
          </div>
          <div>
            <FieldLabel htmlFor="proj-client">Client</FieldLabel>
            <input
              id="proj-client"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              placeholder="Internal"
              className={inputClass}
            />
          </div>
          <div className="flex items-center gap-3 rounded-xl bg-paper p-3 text-[12.5px] text-ink-3 ring-1 ring-line">
            <CalendarDays className="size-4 shrink-0 text-mute" />
            {t.milestones.length} milestones over {t.durationDays} days, starting today.
          </div>
        </form>
      )}
    </Modal>
  );
}

export default function Templates() {
  const [cat, setCat] = useState<Category>("All");
  const [active, setActive] = useState<{ t: Template; start: "preview" | "form" } | null>(null);
  const { projects } = useStore();
  const list = templates.filter((t) => cat === "All" || t.category === cat);
  const fromTemplates = projects.filter((p) => p.template).length;

  return (
    <div className="h-full overflow-y-auto">
      <PageHeader
        title="Templates"
        meta={
          <>
            <span>{templates.length} studio templates</span>
            <span className="text-line-strong">·</span>
            <span>
              {fromTemplates
                ? `${fromTemplates} ${fromTemplates === 1 ? "project" : "projects"} started from templates`
                : "Reusable project and portal structures"}
            </span>
          </>
        }
      >
        <div
          role="tablist"
          aria-label="Template categories"
          className="-mx-4 flex gap-1.5 overflow-x-auto px-4 pb-4 md:-mx-6 md:px-6"
        >
          {categories.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              type="button"
              onClick={() => setCat(c)}
              className={`h-8 shrink-0 cursor-pointer rounded-full px-3.5 text-[12.5px] font-medium transition-colors ${cat === c ? "bg-ink text-surface" : "bg-surface text-ink-3 ring-1 ring-line hover:ring-line-strong"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 md:p-6 xl:grid-cols-3">
        {list.map((t) => (
          <article
            key={t.id}
            className="group flex flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-line transition-shadow hover:shadow-card"
          >
            <button
              type="button"
              onClick={() => setActive({ t, start: "preview" })}
              className="relative h-40 cursor-pointer overflow-hidden text-left"
              aria-label={`Preview ${t.name}`}
            >
              <img
                src={t.cover}
                alt=""
                className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/55 to-transparent" />
              <span className="absolute top-3 left-3 rounded-full bg-surface/90 px-2.5 py-1 text-[11px] font-medium text-ink backdrop-blur">
                {t.category}
              </span>
              <span className="absolute right-3 bottom-3 left-3 flex flex-wrap gap-1">
                {t.folders.slice(0, 4).map((f) => (
                  <span
                    key={f}
                    className="rounded bg-white/20 px-1.5 py-0.5 text-[10.5px] text-white backdrop-blur"
                  >
                    {f}
                  </span>
                ))}
                {t.folders.length > 4 && (
                  <span className="rounded bg-white/20 px-1.5 py-0.5 text-[10.5px] text-white backdrop-blur">
                    +{t.folders.length - 4}
                  </span>
                )}
              </span>
            </button>
            <div className="flex flex-1 flex-col p-4">
              <div className="flex items-center gap-2">
                <i className="size-2.5 rounded-[3px]" style={{ background: t.accent }} />
                <h3 className="text-[14.5px] font-semibold">{t.name}</h3>
              </div>
              <p className="mt-1.5 text-[12.5px] leading-[1.5] text-mute">{t.description}</p>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10.5px] text-faint">
                <span>{t.milestones.length} milestones</span>
                <span>~{t.durationDays} days</span>
                <span>Used {t.uses}×</span>
              </div>
              <div className="mt-auto flex gap-2 pt-4">
                <AppButton size="sm" className="flex-1" onClick={() => setActive({ t, start: "preview" })}>
                  Preview
                </AppButton>
                <AppButton
                  size="sm"
                  variant="primary"
                  className="flex-1"
                  onClick={() => setActive({ t, start: "form" })}
                >
                  Use template
                </AppButton>
              </div>
            </div>
          </article>
        ))}
      </div>

      {active && (
        <UseTemplateDialog
          key={active.t.id + active.start}
          t={active.t}
          start={active.start}
          onClose={() => setActive(null)}
        />
      )}
    </div>
  );
}
