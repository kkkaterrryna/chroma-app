import { Link } from "react-router";
import { LogoMark } from "@/components/brand/Logo";

export default function NotFound() {
  return (
    <div className="flex min-h-full flex-col items-center justify-center bg-paper px-6 py-24 text-center">
      <LogoMark size={36} />
      <p className="mt-8 font-mono text-[12px] tracking-[0.14em] text-faint uppercase">404</p>
      <h1 className="mt-3 font-display text-[36px] font-medium tracking-[-0.03em]">
        This page isn't in the library.
      </h1>
      <p className="mt-3 max-w-[420px] text-[15px] text-mute">
        It may have moved, or the link has expired.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          to="/"
          className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-[14.5px] font-medium text-surface"
        >
          Go home
        </Link>
        <Link
          to="/app/dashboard"
          className="inline-flex h-11 items-center rounded-full bg-surface px-5 text-[14.5px] font-medium ring-1 ring-line-strong"
        >
          Open the app
        </Link>
      </div>
    </div>
  );
}
