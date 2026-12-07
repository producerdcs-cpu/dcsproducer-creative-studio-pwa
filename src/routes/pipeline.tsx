/**
 * /pipeline — Pipeline de produção
 * Dcs Producer® Creative Studio — Fase 2
 */
import { createFileRoute } from "@tanstack/react-router";
import { GATE, STAGES, type StageId } from "@/lib/domain";
import { useDesk } from "@/lib/store";

export const Route = createFileRoute("/pipeline")({
  head: () => ({
    meta: [{ title: "Pipeline · Dcs Producer® Creative Studio" }],
  }),
  component: PipelinePage,
});

function PipelinePage() {
  const cards = useDesk((s) => s.cards);
  const advance = useDesk((s) => s.advance);
  const closeRag = useDesk((s) => s.closeRag);
  const removeCard = useDesk((s) => s.removeCard);

  const byStage = (stage: StageId) => cards.filter((c) => c.stage === stage);

  return (
    <div className="min-h-screen bg-[#0B1220] text-white p-6">
      <header className="mb-8">
        <p className="text-xs tracking-widest text-amber-200/80 uppercase">Dcs Producer®</p>
        <h1 className="font-display text-3xl mt-1">Pipeline</h1>
        <p className="text-sm text-white/60 mt-2">{GATE}</p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {STAGES.map((stage) => (
          <div key={stage.id} className="rounded-lg border border-white/10 bg-white/5 p-3">
            <h2 className="text-sm font-medium text-amber-100/90 mb-3">
              {stage.id === "vendas" ? "Entrega" : stage.label}
            </h2>
            <div className="space-y-2">
              {byStage(stage.id).map((card) => (
                <div
                  key={card.id}
                  className="rounded border border-white/10 bg-[#0B1220]/80 p-3 text-sm"
                >
                  <p className="font-medium">{card.title}</p>
                  <p className="text-white/50 text-xs mt-1 line-clamp-2">{card.summary}</p>
                  <p className="text-white/40 text-xs mt-2">{card.rag}</p>
                  <div className="flex gap-2 mt-3">
                    {stage.id !== "vendas" && (
                      <button
                        onClick={() => advance(card.id)}
                        className="text-xs px-2 py-1 rounded bg-white/10 hover:bg-white/20"
                      >
                        Avançar
                      </button>
                    )}
                    {!card.ragClosed && (
                      <button
                        onClick={() => closeRag(card.id)}
                        className="text-xs px-2 py-1 rounded bg-amber-500/20 text-amber-100 hover:bg-amber-500/30"
                      >
                        Fechar RAG
                      </button>
                    )}
                    <button
                      onClick={() => removeCard(card.id)}
                      className="text-xs px-2 py-1 rounded text-red-300/80 hover:bg-red-500/10"
                    >
                      Remover
                    </button>
                  </div>
                </div>
              ))}
              {byStage(stage.id).length === 0 && (
                <p className="text-xs text-white/30 py-4 text-center">Vazio</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
