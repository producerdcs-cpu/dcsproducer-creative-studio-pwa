/**
 * chrome.tsx — Shell e marca
 * Dcs Producer® Creative Studio — Fase 2
 */
import { Link } from "@tanstack/react-router";
import { GATE } from "@/lib/domain";

export function BrandKicker({ children }: { children?: React.ReactNode }) {
  return (
    <p className="text-xs tracking-widest text-amber-200/80 uppercase">
      {children ?? "Dcs Producer®"}
    </p>
  );
}

export function Shell({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#0B1220] text-white">
      <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4">
        <Link to="/" className="min-w-0">
          <BrandKicker />
          <span className="block font-display text-lg tracking-tight mt-0.5">
            Creative Studio
          </span>
        </Link>
        <nav className="flex gap-4 text-sm text-white/70">
          <Link to="/estudio" className="hover:text-amber-100">
            Estúdio
          </Link>
          <Link to="/pipeline" className="hover:text-amber-100">
            Pipeline
          </Link>
          <Link to="/vitrine" className="hover:text-amber-100">
            Vitrine
          </Link>
        </nav>
      </header>

      <main className="px-6 py-8">
        {title && (
          <div className="mb-6">
            <h1 className="font-display text-2xl sm:text-3xl">{title}</h1>
            <p className="text-xs text-white/50 mt-1">{GATE}</p>
          </div>
        )}
        {children}
      </main>

      <footer className="border-t border-white/10 px-6 py-4 text-xs text-white/40">
        <p>© 2026 Dcs Producer®. Creative Studio.</p>
        <p className="mt-0.5">{GATE}</p>
      </footer>
    </div>
  );
}

export function FlowRail({
  stages,
  current,
}: {
  stages: { id: string; label: string }[];
  current: string;
}) {
  return (
    <ol className="flex flex-wrap gap-2 text-xs">
      {stages.map((s) => (
        <li
          key={s.id}
          className={
            s.id === current
              ? "px-2.5 py-1 rounded bg-amber-500/20 text-amber-100"
              : "px-2.5 py-1 rounded bg-white/5 text-white/50"
          }
        >
          {s.label}
        </li>
      ))}
    </ol>
  );
}
