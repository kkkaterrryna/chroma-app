import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";
import { Check } from "lucide-react";
import Modal, { FieldLabel, inputClass } from "@/components/ui/Modal";
import { collectionColours } from "./data";
import { useStore } from "./store";
import { AppButton, Segmented } from "./ui";

export function NewCollectionDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { createCollection } = useStore();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [client, setClient] = useState("");
  const [colour, setColour] = useState(collectionColours[0]);
  const [tried, setTried] = useState(false);

  const close = () => {
    setName("");
    setClient("");
    setTried(false);
    onClose();
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!name.trim()) return;
    const id = createCollection({
      name: name.trim(),
      client: client.trim() || "Internal",
      colour,
      description: "A new collection. Drop assets in from the library or upload straight here.",
    });
    close();
    navigate(`/app/library?collection=${id}`);
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title="New collection"
      description="Group assets for a client, a shoot or an idea. You can turn any collection into a moodboard."
      footer={
        <>
          <AppButton variant="ghost" onClick={close}>
            Cancel
          </AppButton>
          <AppButton variant="primary" type="submit" form="new-collection">
            Create collection
          </AppButton>
        </>
      }
    >
      <form id="new-collection" onSubmit={submit} noValidate className="space-y-4">
        <div>
          <FieldLabel htmlFor="col-name">Name</FieldLabel>
          <input
            id="col-name"
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={tried && !name.trim()}
            placeholder="e.g. Halden — Autumn stills"
            className={inputClass}
          />
          {tried && !name.trim() && (
            <p className="mt-1.5 text-[12px] text-clay">Give the collection a name.</p>
          )}
        </div>
        <div>
          <FieldLabel htmlFor="col-client">Client</FieldLabel>
          <input
            id="col-client"
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="Internal"
            className={inputClass}
          />
        </div>
        <div>
          <span className="mb-2 block text-[12.5px] font-medium text-ink-2">Colour</span>
          <div className="flex flex-wrap gap-2">
            {collectionColours.map((c) => (
              <button
                key={c}
                type="button"
                aria-label={`Colour ${c}`}
                aria-pressed={colour === c}
                onClick={() => setColour(c)}
                className={`flex size-8 cursor-pointer items-center justify-center rounded-lg text-white transition-transform hover:scale-105 ${colour === c ? "ring-2 ring-ink ring-offset-2 ring-offset-surface" : ""}`}
                style={{ background: c }}
              >
                {colour === c && <Check className="size-4" strokeWidth={2.5} />}
              </button>
            ))}
          </div>
        </div>
      </form>
    </Modal>
  );
}

type Role = "editor" | "reviewer" | "client";
const roleHint: Record<Role, string> = {
  editor: "Can upload, edit, organise and share.",
  reviewer: "Can view, comment and approve. No downloads of originals.",
  client: "Sees only shared portals and links you send them.",
};

export function InviteDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { notify } = useStore();
  const [emails, setEmails] = useState("");
  const [role, setRole] = useState<Role>("editor");
  const [tried, setTried] = useState(false);

  const list = emails
    .split(/[\s,;]+/)
    .map((e) => e.trim())
    .filter(Boolean);
  const valid = list.length > 0 && list.every((e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e));

  const close = () => {
    setEmails("");
    setTried(false);
    onClose();
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!valid) return;
    notify({
      title: `Invite sent to ${list.length} ${list.length === 1 ? "person" : "people"}`,
      body: `${list.join(", ")} · ${role}`,
      tone: "success",
    });
    close();
  };

  return (
    <Modal
      open={open}
      onClose={close}
      title="Invite to Northfold Studio"
      description="Guests and clients are always free. Members are billed per seat on the Studio plan."
      footer={
        <>
          <AppButton variant="ghost" onClick={close}>
            Cancel
          </AppButton>
          <AppButton variant="primary" type="submit" form="invite-form">
            Send invites
          </AppButton>
        </>
      }
    >
      <form id="invite-form" onSubmit={submit} noValidate className="space-y-4">
        <div>
          <FieldLabel htmlFor="invite-emails">Email addresses</FieldLabel>
          <textarea
            id="invite-emails"
            autoFocus
            rows={3}
            value={emails}
            onChange={(e) => setEmails(e.target.value)}
            aria-invalid={tried && !valid}
            placeholder="sam@northfold.studio, jo@halden.co"
            className="w-full resize-none rounded-lg bg-paper p-3 text-[13.5px] ring-1 ring-line placeholder:text-faint focus:ring-ink/35 focus:outline-none aria-[invalid=true]:ring-clay"
          />
          {tried && !valid && (
            <p className="mt-1.5 text-[12px] text-clay">
              Add one or more valid emails, separated by commas.
            </p>
          )}
        </div>
        <div>
          <span className="mb-2 block text-[12.5px] font-medium text-ink-2">Role</span>
          <Segmented
            label="Role"
            value={role}
            onChange={setRole}
            options={[
              { value: "editor", label: "Editor" },
              { value: "reviewer", label: "Reviewer" },
              { value: "client", label: "Client" },
            ]}
          />
          <p className="mt-2 text-[12px] text-mute">{roleHint[role]}</p>
        </div>
      </form>
    </Modal>
  );
}
