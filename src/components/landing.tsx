/**
 * landing.tsx — Página inicial
 * Dcs Producer® Creative Studio — Fase 2
 */
import { Link } from "@tanstack/react-router";
import { GATE, STAGES } from "@/lib/domain";
import { BrandKicker } from "@/components/chrome";

export function Landing() {
  return (
    <div className="min-h-screen bg-[#0B1220] text-white">
      <header className="px-6 py-6 flex items-center justify-between">
        <div>
          <BrandKicker />
          <span className="block font-display text-xl mt-0.5">Creative Studio</span>
        </div>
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

      <section className="px-6 py-16 max-w-3xl">
        <p className="text-amber-200/80 text-sm tracking-wide uppercase">Studio OS · Fase 2</p>
        <h1 className="font-display text-4xl sm:text-5xl mt-3 leading-tight">
          O Estúdio IA do ecossistema criativo
        </h1>
        <p className="mt-5 text-white/60 text-lg max-w-xl">
          Centralize produção, pipeline, governança e vitrine. Agentes SIA, Gate Aegis e
          GenAI RAG no mesmo ciclo — do briefing à entrega.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/estudio"
            className="rounded bg-amber-500/90 hover:bg-amber-400 text-[#0B1220] font-medium px-5 py-2.5 text-sm"
          >
            Abrir Estúdio
          </Link>
          <Link
            to="/pipeline"
            className="rounded border border-white/20 hover:border-white/40 px-5 py-2.5 text-sm"
          >
            Ver Pipeline
          </Link>
        </div>
      </section>

      <section className="px-6 py-10 border-t border-white/10">
        <h2 className="text-sm font-medium text-amber-100/90 mb-4">Estações do ciclo</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STAGES.map((s) => (
            <div
              key={s.id}
              className="rounded-lg border border-white/10 bg-white/5 p-4"
            >
              <p className="text-xs text-amber-200/70 uppercase">{s.id}</p>
              <p className="font-medium mt-1">{s.label}</p>
              <p className="text-sm text-white/50 mt-1">{s.hint}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="px-6 py-6 border-t border-white/10 text-xs text-white/40">
        <p>© 2026 Dcs Producer®. Creative Studio.</p>
        <p className="mt-0.5">{GATE}</p>
      </footer>
    </div>
  );
}
