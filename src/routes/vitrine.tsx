/**
 * /vitrine — Vitrine comercial
 * Dcs Producer® Creative Studio — Fase 2
 * Validação: leadSchema (Zod)
 */
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GATE } from "@/lib/domain";
import { safeParseLead } from "@/lib/schemas";
import { useDesk } from "@/lib/store";

export const Route = createFileRoute("/vitrine")({
  head: () => ({
    meta: [{ title: "Vitrine · Dcs Producer® Creative Studio" }],
  }),
  component: VitrinePage,
});

function VitrinePage() {
  const cards = useDesk((s) => s.cards);
  const leads = useDesk((s) => s.leads);
  const addLead = useDesk((s) => s.addLead);
  const [formError, setFormError] = useState<string | null>(null);

  const vitrineCards = cards.filter(
    (c) => c.stage === "vitrine" || c.stage === "vendas" || c.ragClosed,
  );

  function handleInterest(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError(null);
    const form = e.currentTarget;
    const data = new FormData(form);

    const parsed = safeParseLead({
      name: String(data.get("name") || "").trim(),
      org: String(data.get("org") || "").trim(),
      lineId: "studio",
      message: String(data.get("message") || "").trim(),
    });

    if (!parsed.success) {
      const first = parsed.error.errors[0];
      setFormError(first?.message ?? "Dados inválidos");
      return;
    }

    addLead(parsed.data);
    form.reset();
  }

  return (
    <div className="min-h-screen bg-[#0B1220] text-white p-6">
      <header className="mb-8">
        <p className="text-xs tracking-widest text-amber-200/80 uppercase">Dcs Producer®</p>
        <h1 className="font-display text-3xl mt-1">Vitrine</h1>
        <p className="text-sm text-white/60 mt-2">{GATE}</p>
      </header>

      <section className="mb-10">
        <h2 className="text-lg font-medium text-amber-100/90 mb-4">Peças na vitrine</h2>
        {vitrineCards.length === 0 ? (
          <p className="text-sm text-white/40">
            Nenhuma peça publicada ainda. Use o Estúdio e avance no Pipeline.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vitrineCards.map((card) => (
              <article
                key={card.id}
                className="rounded-lg border border-white/10 bg-white/5 p-4"
              >
                <p className="text-xs text-amber-200/70 uppercase tracking-wide">{card.lineId}</p>
                <h3 className="font-medium mt-1">{card.title}</h3>
                <p className="text-sm text-white/50 mt-2 line-clamp-3">{card.summary}</p>
                {card.ragClosed && (
                  <span className="inline-block mt-3 text-xs px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200">
                    RAG fechado
                  </span>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="max-w-md">
        <h2 className="text-lg font-medium text-amber-100/90 mb-4">Manifestar interesse</h2>
        <form onSubmit={handleInterest} className="space-y-3">
          <input
            name="name"
            placeholder="Seu nome"
            className="w-full rounded bg-white/5 border border-white/10 px-3 py-2 text-sm"
          />
          <input
            name="org"
            placeholder="Organização"
            className="w-full rounded bg-white/5 border border-white/10 px-3 py-2 text-sm"
          />
          <textarea
            name="message"
            rows={3}
            placeholder="Mensagem"
            className="w-full rounded bg-white/5 border border-white/10 px-3 py-2 text-sm"
          />
          {formError && <p className="text-sm text-red-400">{formError}</p>}
          <button
            type="submit"
            className="rounded bg-amber-500/90 hover:bg-amber-400 text-[#0B1220] font-medium px-5 py-2.5 text-sm"
          >
            Enviar
          </button>
        </form>

        {leads.length > 0 && (
          <div className="mt-6 space-y-2">
            <p className="text-xs text-white/40 uppercase tracking-wide">Leads recentes</p>
            {leads.slice(0, 5).map((lead) => (
              <div key={lead.id} className="text-sm border-l-2 border-amber-500/40 pl-3">
                <p className="font-medium">
                  {lead.name}
                  {lead.org ? ` · ${lead.org}` : ""}
                </p>
                <p className="text-white/50 text-xs">{lead.message}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
