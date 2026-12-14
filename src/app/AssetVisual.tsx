import { Play } from "lucide-react";
import { media } from "@/data/media";
import { versionFilter, type Asset } from "./data";

type Props = {
  asset: Asset;
  version?: number;
  className?: string;
  /** "cover" fills the box (cards); "contain" shows the whole asset (viewer). */
  fit?: "cover" | "contain";
  showPlay?: boolean;
};

/**
 * Renders any asset: photography as images, brand and document files as
 * crisp SVG artwork so they scale from thumbnails to the full viewer.
 */
export default function AssetVisual({
  asset,
  version,
  className = "",
  fit = "cover",
  showPlay = true,
}: Props) {
  const filter = versionFilter(version ?? asset.version, asset.version);

  if (asset.src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={asset.src}
          alt={asset.name}
          draggable={false}
          className={`size-full transition-[filter] duration-500 ${fit === "cover" ? "object-cover" : "object-contain"}`}
          style={{ filter }}
        />
        {asset.kind === "video" && showPlay && (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex size-11 items-center justify-center rounded-full bg-white/85 text-ink shadow-float backdrop-blur">
              <Play className="ml-0.5 size-4" fill="currentColor" />
            </span>
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ filter }}>
      <Synthetic visual={asset.visual!} fit={fit} />
    </div>
  );
}

function Synthetic({
  visual,
  fit,
}: {
  visual: NonNullable<Asset["visual"]>;
  fit: "cover" | "contain";
}) {
  const par = fit === "cover" ? "xMidYMid slice" : "xMidYMid meet";
  const common = { className: "block size-full", preserveAspectRatio: par } as const;

  switch (visual) {
    case "logo-aurelia":
      return (
        <svg viewBox="0 0 400 300" {...common}>
          <rect width="400" height="300" fill="#F2EDE4" />
          <text
            x="200"
            y="168"
            textAnchor="middle"
            fontFamily="Instrument Serif, serif"
            fontStyle="italic"
            fontSize="78"
            fill="#16171B"
          >
            Aurelia
          </text>
          <text
            x="200"
            y="208"
            textAnchor="middle"
            fontFamily="Geist Mono, monospace"
            fontSize="10"
            letterSpacing="3"
            fill="#9B988F"
          >
            PRIMARY WORDMARK
          </text>
        </svg>
      );
    case "logo-halden":
      return (
        <svg viewBox="0 0 400 300" {...common}>
          <rect width="400" height="300" fill="#23362B" />
          <g transform="translate(118 132)" fill="#ECE6D8">
            <rect x="0" y="0" width="10" height="36" rx="1.5" />
            <rect x="22" y="0" width="10" height="36" rx="1.5" />
            <rect x="10" y="14" width="12" height="8" />
          </g>
          <text
            x="166"
            y="163"
            fontFamily="Instrument Sans, sans-serif"
            fontWeight="600"
            fontSize="30"
            letterSpacing="6"
            fill="#ECE6D8"
          >
            HALDEN
          </text>
        </svg>
      );
    case "palette-ss25": {
      const sw = [
        ["#E8E1D3", "Oat"],
        ["#CFC6B4", "Linen"],
        ["#A99C84", "Sand"],
        ["#5B5A3E", "Olive"],
        ["#2A2620", "Umber"],
      ];
      return (
        <svg viewBox="0 0 300 300" {...common}>
          {sw.map(([c, n], i) => (
            <g key={c}>
              <rect x={i * 60} y="0" width="60" height="300" fill={c} />
              <text
                x={i * 60 + 8}
                y="276"
                fontFamily="Geist Mono, monospace"
                fontSize="8"
                fill={i > 2 ? "#F2EDE4" : "#2A2620"}
              >
                {n}
              </text>
              <text
                x={i * 60 + 8}
                y="288"
                fontFamily="Geist Mono, monospace"
                fontSize="7"
                opacity="0.7"
                fill={i > 2 ? "#F2EDE4" : "#2A2620"}
              >
                {c}
              </text>
            </g>
          ))}
        </svg>
      );
    }
    case "pdf-lookbook":
      return (
        <svg viewBox="0 0 308 400" {...common}>
          <rect width="308" height="400" fill="#F4EFE6" />
          <image
            href={media.portrait}
            x="24"
            y="24"
            width="160"
            height="200"
            preserveAspectRatio="xMidYMid slice"
          />
          <image
            href={media.handbag}
            x="196"
            y="24"
            width="88"
            height="110"
            preserveAspectRatio="xMidYMid slice"
          />
          <text
            x="24"
            y="270"
            fontFamily="Instrument Serif, serif"
            fontStyle="italic"
            fontSize="34"
            fill="#1E1D19"
          >
            Lookbook
          </text>
          <text
            x="24"
            y="296"
            fontFamily="Geist Mono, monospace"
            fontSize="9"
            letterSpacing="2"
            fill="#6C6B67"
          >
            AURELIA · SPRING SUMMER 25
          </text>
          {[322, 334, 346].map((y, i) => (
            <rect
              key={y}
              x="24"
              y={y}
              width={[220, 200, 140][i]}
              height="4"
              rx="2"
              fill="#1E1D19"
              opacity="0.14"
            />
          ))}
          <text
            x="284"
            y="380"
            textAnchor="end"
            fontFamily="Geist Mono, monospace"
            fontSize="8"
            fill="#9B988F"
          >
            01 / 32
          </text>
        </svg>
      );
    case "pdf-guidelines":
      return (
        <svg viewBox="0 0 308 400" {...common}>
          <rect width="308" height="400" fill="#ECE6D8" />
          <rect width="308" height="190" fill="#23362B" />
          <g transform="translate(28 34)" fill="#ECE6D8">
            <rect x="0" y="0" width="6" height="20" rx="1" />
            <rect x="12" y="0" width="6" height="20" rx="1" />
            <rect x="6" y="8" width="6" height="4" />
          </g>
          <text
            x="28"
            y="150"
            fontFamily="Instrument Sans, sans-serif"
            fontWeight="500"
            fontSize="30"
            fill="#ECE6D8"
          >
            Brand
          </text>
          <text
            x="28"
            y="178"
            fontFamily="Instrument Sans, sans-serif"
            fontWeight="500"
            fontSize="30"
            fill="#ECE6D8"
          >
            Guidelines
          </text>
          {["#23362B", "#ECE6D8", "#B5643F", "#9DAA94"].map((col, i) => (
            <rect
              key={col}
              x={28 + i * 62}
              y="214"
              width="54"
              height="54"
              rx="4"
              fill={col}
              stroke="#23362B"
              strokeOpacity="0.15"
            />
          ))}
          {[296, 310, 324].map((y, i) => (
            <rect
              key={y}
              x="28"
              y={y}
              width={[230, 200, 160][i]}
              height="5"
              rx="2.5"
              fill="#23362B"
              opacity="0.18"
            />
          ))}
          <text
            x="28"
            y="378"
            fontFamily="Geist Mono, monospace"
            fontSize="9"
            letterSpacing="2"
            fill="#23362B"
            opacity="0.6"
          >
            EDITION 2025 · V3
          </text>
        </svg>
      );
    case "pdf-press":
      return (
        <svg viewBox="0 0 308 400" {...common}>
          <rect width="308" height="400" fill="#FFFFFF" />
          <text
            x="28"
            y="48"
            fontFamily="Geist Mono, monospace"
            fontSize="9"
            letterSpacing="2"
            fill="#2F47D0"
          >
            PRESS RELEASE · EMBARGOED
          </text>
          <text
            x="28"
            y="88"
            fontFamily="Instrument Sans, sans-serif"
            fontWeight="500"
            fontSize="22"
            fill="#16171B"
          >
            Aurelia unveils its
          </text>
          <text
            x="28"
            y="114"
            fontFamily="Instrument Sans, sans-serif"
            fontWeight="500"
            fontSize="22"
            fill="#16171B"
          >
            Spring Summer 25
          </text>
          {Array.from({ length: 14 }).map((_, i) => (
            <rect
              key={i}
              x="28"
              y={146 + i * 15}
              width={i % 5 === 4 ? 150 : 252}
              height="5"
              rx="2.5"
              fill="#16171B"
              opacity="0.1"
            />
          ))}
        </svg>
      );
    case "type-specimen":
      return (
        <svg viewBox="0 0 300 300" {...common}>
          <rect width="300" height="300" fill="#ECE6D8" />
          <text
            x="26"
            y="168"
            fontFamily="Instrument Sans, sans-serif"
            fontWeight="500"
            fontSize="130"
            letterSpacing="-6"
            fill="#23362B"
          >
            Aa
          </text>
          <text
            x="28"
            y="228"
            fontFamily="Instrument Sans, sans-serif"
            fontWeight="600"
            fontSize="16"
            fill="#23362B"
          >
            Halden Grotesk
          </text>
          <text
            x="28"
            y="250"
            fontFamily="Geist Mono, monospace"
            fontSize="9"
            letterSpacing="1.5"
            fill="#23362B"
            opacity="0.6"
          >
            REGULAR · MEDIUM · BOLD
          </text>
        </svg>
      );
  }
}
