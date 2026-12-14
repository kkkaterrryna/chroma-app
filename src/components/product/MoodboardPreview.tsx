import { Filter, Hand, MousePointer2, StickyNote, Type, ZoomIn } from "lucide-react";
import { AppWindow, Avatar, AvatarStack, Tag } from "@/components/ui/primitives";
import { media, people } from "@/data/media";

export default function MoodboardPreview() {
  return (
    <AppWindow title="chroma.app/northfold/collections/quiet-material">
      <div className="flex h-12 items-center gap-3 border-b border-line px-4">
        <span className="size-2.5 rounded-[3px] bg-clay" />
        <span className="text-[13px] font-semibold">Quiet Material</span>
        <Tag tone="cobalt">
          <Filter className="size-3" /> Smart · #material + warm stone
        </Tag>
        <div className="ml-auto flex items-center gap-3">
          <AvatarStack people={[people.ines, people.mara, people.ruth]} size={22} />
          <span className="flex h-7 items-center rounded-md bg-slate p-0.5 text-[11px]">
            <span className="rounded-[5px] bg-surface px-2.5 py-1 font-medium shadow-sm">
              Board
            </span>
            <span className="px-2.5 py-1 text-mute">Grid</span>
          </span>
        </div>
      </div>

      <div
        className="relative h-[470px] overflow-hidden bg-paper"
        style={{
          backgroundImage: "radial-gradient(rgba(22,23,27,0.09) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      >
        {/* Canvas items */}
        <figure className="absolute top-8 left-8 w-[176px] rounded-lg bg-surface p-1.5 shadow-card">
          <img src={media.vases} alt="" className="h-[210px] w-full rounded-md object-cover" />
          <figcaption className="px-1 pt-1.5 text-[10.5px] text-mute">Still_Vessels_04</figcaption>
        </figure>

        <figure className="absolute top-12 left-[214px] w-[232px] rounded-lg bg-surface p-1.5 shadow-float ring-2 ring-cobalt">
          <img src={media.dunes} alt="" className="h-[150px] w-full rounded-md object-cover" />
          <figcaption className="flex items-center justify-between px-1 pt-1.5 text-[10.5px] text-mute">
            Location_Merzouga_012 <span className="font-mono text-faint">RAW</span>
          </figcaption>
          {["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map(
            (p) => (
              <span
                key={p}
                className={`absolute size-2 rounded-[2px] border-[1.5px] border-cobalt bg-white ${p}`}
              />
            ),
          )}
          <span className="absolute -top-7 left-0 rounded-md bg-cobalt px-2 py-0.5 text-[10px] font-medium text-white">
            Inès Moreau
          </span>
        </figure>

        <figure className="absolute top-8 right-8 w-[150px] rounded-lg bg-surface p-1.5 shadow-card">
          <img src={media.portrait} alt="" className="h-[188px] w-full rounded-md object-cover" />
        </figure>

        <div className="absolute top-[232px] left-[214px] w-[150px] rounded-lg bg-[#F3E9C9] p-3 shadow-card">
          <div className="font-mono text-[9.5px] tracking-[0.08em] text-[#8A6A1F] uppercase">
            Direction
          </div>
          <p className="mt-1.5 font-serif text-[17px] leading-[1.15] text-[#4B3B14] italic">
            Tactile, sun-washed, a little unpolished.
          </p>
        </div>

        <div className="absolute top-[300px] left-8 w-[176px] rounded-lg bg-surface p-2.5 shadow-card">
          <div className="text-[10.5px] font-medium">Palette — extracted</div>
          <div className="mt-2 grid grid-cols-5 gap-1">
            {["#C9B79C", "#A99C84", "#5B5A3E", "#CC6A4B", "#2A2620"].map((c) => (
              <span key={c} className="aspect-square rounded" style={{ background: c }} />
            ))}
          </div>
          <div className="mt-1.5 font-mono text-[9.5px] text-faint">#C9B79C · #CC6A4B</div>
        </div>

        <figure className="absolute top-[268px] left-[384px] w-[180px] rounded-lg bg-surface p-1.5 shadow-card">
          <img src={media.stairs} alt="" className="h-[112px] w-full rounded-md object-cover" />
        </figure>

        {/* Comment pin */}
        <div className="absolute top-[176px] left-[452px] flex items-start gap-2">
          <span className="flex size-7 items-center justify-center rounded-full rounded-bl-none bg-clay ring-2 ring-white">
            <span className="text-[9px] font-semibold text-white">RA</span>
          </span>
          <div className="w-[168px] rounded-xl bg-surface p-2.5 shadow-float ring-1 ring-line">
            <div className="flex items-center gap-1.5 text-[10.5px] font-medium">
              <Avatar person={people.ruth} size={16} /> Ruth{" "}
              <span className="font-normal text-faint">· now</span>
            </div>
            <p className="mt-1 text-[11px] leading-snug text-ink-3">
              This light is the reference for the packaging shoot.
            </p>
          </div>
        </div>

        {/* Cursor */}
        <div className="absolute top-[318px] left-[586px] flex items-start">
          <MousePointer2 className="size-4 fill-moss text-white" />
          <span className="mt-3.5 -ml-0.5 rounded-md bg-moss px-1.5 py-0.5 text-[10px] font-medium text-white">
            Theo
          </span>
        </div>

        {/* Toolbar */}
        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-xl bg-ink p-1 shadow-float">
          {[MousePointer2, Hand, StickyNote, Type, ZoomIn].map((Icon, i) => (
            <span
              key={i}
              className={`flex size-8 items-center justify-center rounded-lg ${i === 0 ? "bg-white/15 text-white" : "text-white/60"}`}
            >
              <Icon className="size-4" strokeWidth={1.75} />
            </span>
          ))}
          <span className="mx-1 h-5 w-px bg-white/15" />
          <span className="px-2 font-mono text-[10.5px] text-white/70">86%</span>
        </div>
      </div>
    </AppWindow>
  );
}
