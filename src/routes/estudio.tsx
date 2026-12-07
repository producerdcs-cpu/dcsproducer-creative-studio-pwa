/**
 * /estudio — Núcleo do Studio IA
 * Dcs Producer® Creative Studio — Fase 2
 */
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { AGENTS, GATE, STAGES, type StageId } from "@/lib/domain";
import { useDesk } from "@/lib/store";

export const Route = createFileRoute("/estudio")({
  head: () => ({
    meta: [{ title: "Estúdio · Dcs Producer® Creative Studio" }],
  }),
  component: EstudioPage,
});

function EstudioPage() {
  const addRun = useDesk((s) => s.addRun);
  const addCard = useDesk((s) => s.addCard);

  const [prompt, setPrompt] = useState("");
  const [stage, setStage] = useState<StageId>("pessoal");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function handleCompose() {
    if (prompt.trim().length < 8) {
      setError("Descreva a tela em pelo menos uma frase.");
      return;
    }
    setBusy(true);
    setError("");
    setResult(null);

    try {
      // Em produção completa: chamar composeWithSia
      // Por enquanto: feedback local de core seguro
      const stageLabel = STAGES.find((s) => s.id === stage)?.label ?? stage;
      const note = `Estúdio recebeu o pedido na estação ${stageLabel}.\n\n${GATE}\n\nAgentes ativos: ${AGENTS.map((a) => a.name).join(", ")}.\n\nPedido: “${prompt.slice(0, 200)}”`;

      setResult(note);

      addCard({
        title: prompt.slice(0, 60) || "Pedido do estúdio",
        lineId: "studio",
        stage,
        summary: prompt.slice(0, 160),
        skills: ["brand"],
        agents: ["arauto", "lume"],
        rag: "Origem registrada no estúdio. Aguardando fechamento RAG.",
      });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao compor");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0B1220] text-white p-6">
      <header className="mb-8">
        <p className="text-xs tracking-widest text-amber-200/80 uppercase">Dcs Producer®</p>
        <h1 className="font-display text-3xl mt-1">Estúdio IA</h1>
        <p className="text-sm text-white/60 mt-2">{GATE}</p>
      </header>

      <div className="max-w-2xl space-y-4">
        <div>
          <label className="block text-sm text-white/70 mb-1">Estação</label>
          <select
            value={stage}
            onChange={(e) => setStage(e.target.value as StageId)}
            className="w-full rounded bg-white/5 border border-white/10 px-3 py-2 text-sm"
          >
            {STAGES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-white/70 mb-1">Descreva a tela ou pedido</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={4}
            placeholder="Ex: Painel de aprovação de vídeos por cliente"
            className="w-full rounded bg-white/5 border border-white/10 px-3 py-2 text-sm"
          />
        </div>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <button
          onClick={handleCompose}
          disabled={busy}
          className="rounded bg-amber-500/90 hover:bg-amber-400 text-[#0B1220] font-medium px-5 py-2.5 text-sm disabled:opacity-50"
        >
          {busy ? "Compondo…" : "Compor com SIA"}
        </button>

        {result && (
          <div className="mt-6 rounded border border-white/10 bg-white/5 p-4 text-sm whitespace-pre-wrap">
            {result}
          </div>
        )}
      </div>
    </div>
  );
}
