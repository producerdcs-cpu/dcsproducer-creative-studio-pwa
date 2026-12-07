/**
 * compose.functions.ts — Núcleo SIA GenAI do Dcs Producer® Creative Studio
 * Fase 2 · Studio OS
 *
 * - composeWithSia: tenta orquestrador remoto (XAI)
 * - Fallback: atelier local com corpus da linha
 * - Nenhum segredo hardcoded
 */

import { createServerFn } from "@tanstack/react-start";
import {
  AGENTS,
  GATE,
  STAGES,
  type ComposeInput,
  type ScreenSpec,
  type StageId,
} from "@/lib/domain";

const MAX_PROMPT = 800;

function asText(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function parseInput(input: unknown): ComposeInput {
  if (!input || typeof input !== "object") throw new Error("Pedido inválido.");
  const data = input as Partial<ComposeInput>;
  const prompt = asText(data.prompt, MAX_PROMPT);
  if (prompt.length < 8) throw new Error("Descreva a tela em pelo menos uma frase.");
  const stage = (typeof data.stage === "string" ? data.stage : "pessoal") as StageId;
  const lineId = typeof data.lineId === "string" ? data.lineId : "studio";
  const skills = Array.isArray(data.skills)
    ? data.skills.filter((item): item is string => typeof item === "string").slice(0, 6)
    : [];
  const agents = Array.isArray(data.agents)
    ? data.agents.filter((item): item is string => typeof item === "string").slice(0, 8)
    : [];
  return { prompt, stage, lineId, skills, agents };
}

/** Fallback local — Atelier (sem chamada externa) */
function composeAtelier(input: ComposeInput): ScreenSpec {
  const stageLabel =
    STAGES.find((s) => s.id === input.stage)?.label ?? input.stage;
  const agentNames = input.agents.length
    ? input.agents
        .map((id) => AGENTS.find((a) => a.id === id)?.name ?? id)
        .join(", ")
    : "Arauto";

  return {
    title: `${input.lineId} · ${stageLabel}`,
    subtitle: input.prompt.slice(0, 180),
    kpis: [
      { label: "Estação", value: stageLabel, hint: "Pipeline atual" },
      { label: "Agentes", value: String(Math.max(1, input.agents.length)), hint: "SIA neste ciclo" },
      { label: "Skills", value: String(input.skills.length), hint: "Sandbox ligado" },
    ],
    pulse: STAGES.map((s, i) => ({
      label: s.id === "vendas" ? "Entrega" : s.label,
      value: s.id === input.stage ? 68 : i < STAGES.findIndex((x) => x.id === input.stage) ? 100 : 14,
    })),
    rows: [
      {
        name: `Briefing · ${input.lineId}`,
        status: "em curso",
        owner: "Kron",
        next: "voz do produtor",
      },
      {
        name: "Gate Aegis",
        status: input.stage === "governanca" ? "em revisão" : "aguardando",
        owner: "Gate Aegis",
        next: "GitHub",
      },
    ],
    sources: [GATE, "GenAI RAG", "Atelier local"],
    synthesis: `Linha ${input.lineId} na estação ${stageLabel}. Pedido: “${input.prompt.slice(0, 220)}”. Agentes: ${agentNames}.`,
    closure: `Fechamento local. ${GATE}. Pessoal → Vitrine → Governança → Entrega compartilham o mesmo registro.`,
    governance: GATE,
    offer: "Operação gerada pelo ateliê do Creative Studio",
  };
}

function extractJson(text: string): unknown {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    return JSON.parse(text.slice(start, end + 1));
  } catch {
    return null;
  }
}

async function trySia(input: ComposeInput, fallback: ScreenSpec): Promise<ScreenSpec | null> {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) return null;

  const system = `Você é o orquestrador SIA do Dcs Producer® Creative Studio.
Retorne APENAS um JSON válido no formato ScreenSpec (title, subtitle, kpis[3], pulse, rows, sources, synthesis, closure, governance, offer).
Marca: Dcs Producer®. Gate: ${GATE}.
Agentes disponíveis: Arauto, LUME, MetaRAG, Gate Aegis, Kron, SENTRA, Oferta.
Não invente preços, links ou dados oficiais.`;

  const user = JSON.stringify({
    prompt: input.prompt,
    lineId: input.lineId,
    stage: input.stage,
    skills: input.skills,
    agents: input.agents,
  });

  try {
    const response = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-3",
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        temperature: 0.4,
      }),
    });

    if (!response.ok) {
      console.error(`SIA compose failed: ${response.status}`);
      return null;
    }

    const body = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = body.choices?.[0]?.message?.content ?? "";
    const parsed = extractJson(text);
    if (!parsed || typeof parsed !== "object") return null;

    // Normalização mínima
    const data = parsed as Record<string, unknown>;
    return {
      ...fallback,
      title: typeof data.title === "string" ? data.title.slice(0, 80) : fallback.title,
      subtitle: typeof data.subtitle === "string" ? data.subtitle.slice(0, 220) : fallback.subtitle,
      synthesis: typeof data.synthesis === "string" ? data.synthesis.slice(0, 700) : fallback.synthesis,
      closure: typeof data.closure === "string" ? data.closure.slice(0, 400) : fallback.closure,
      governance: typeof data.governance === "string" ? data.governance : GATE,
      offer: typeof data.offer === "string" ? data.offer : fallback.offer,
      sources: Array.isArray(data.sources)
        ? (data.sources as string[]).slice(0, 6)
        : fallback.sources,
    };
  } catch (err) {
    console.error("SIA error", err);
    return null;
  }
}

export const composeWithSia = createServerFn({ method: "POST" })
  .validator((input: unknown) => parseInput(input))
  .handler(async ({ data }) => {
    const fallback = composeAtelier(data);
    try {
      const screen = await trySia(data, fallback);
      if (screen) return { source: "sia" as const, screen, note: "" };
    } catch (error) {
      console.error("SIA compose error", error instanceof Error ? error.message : "unknown");
    }
    return {
      source: "atelier" as const,
      screen: fallback,
      note: "Orquestrador remoto indisponível. O ateliê compôs esta tela com o corpus da linha.",
    };
  });

export const STAGE_ORDER = STAGES;
