/**
 * compose.functions.ts — Núcleo SIA GenAI do Dcs Producer® Creative Studio
 * Fase 2 · Studio OS
 *
 * - composeWithSia: tenta orquestrador remoto (XAI)
 * - Fallback: atelier local com corpus da linha
 * - Nenhum segredo hardcoded
 */

import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import {
  AGENTS,
  GATE,
  STAGES,
  type ComposeInput,
  type ScreenSpec,
  type StageId,
} from "@/lib/domain";

const MAX_PROMPT = 800;
const MAX_TOKENS = 700;
const SIA_TIMEOUT_MS = 20_000;

// Listas permitidas: valores fora delas caem no padrão, nunca seguem crus
// para o prompt remoto nem para a tela composta.
const ALLOWED_STAGES = new Set<StageId>(STAGES.map((s) => s.id));
const ALLOWED_LINES = new Set(["studio", "medbeds", "aegis"]);
const ALLOWED_AGENTS = new Set(AGENTS.map((a) => a.id));
const ALLOWED_SKILLS = new Set(["brand", "gap", "cpq", "pre-send", "rag-sst"]);

// Limite de uso do caminho remoto (custo xAI). Contadores em memória, por
// instância do servidor: são mitigação, não garantia distribuída — cold
// start zera e instâncias paralelas contam separado. O teto duro continua
// sendo o limite de gasto na conta xAI e/ou regra de rate limit na borda
// (Vercel Firewall), a configurar fora do código. Ao atingir o limite, a
// função degrada para o ateliê local em vez de falhar.
function envLimit(name: string, fallback: number, max: number) {
  const raw = Number(process.env[name]);
  if (!Number.isFinite(raw) || raw <= 0) return fallback;
  return Math.min(Math.floor(raw), max);
}
const IP_WINDOW_MS = 60 * 60 * 1000;
const ipHits = new Map<string, number[]>();
let dayKey = "";
let dayCount = 0;

function siaBudgetAvailable(): boolean {
  const now = Date.now();
  const today = new Date(now).toISOString().slice(0, 10);
  if (today !== dayKey) {
    dayKey = today;
    dayCount = 0;
  }
  if (dayCount >= envLimit("SIA_DAILY_LIMIT", 100, 10_000)) return false;

  let ip = "";
  try {
    ip = getRequestIP({ xForwardedFor: true }) ?? "";
  } catch {
    ip = "";
  }
  if (ip) {
    const recent = (ipHits.get(ip) ?? []).filter((t) => now - t < IP_WINDOW_MS);
    if (recent.length >= envLimit("SIA_IP_HOURLY_LIMIT", 10, 1_000)) {
      ipHits.set(ip, recent);
      return false;
    }
    recent.push(now);
    ipHits.set(ip, recent);
    if (ipHits.size > 5_000) {
      for (const [key, hits] of ipHits) {
        if (hits.every((t) => now - t >= IP_WINDOW_MS)) ipHits.delete(key);
      }
    }
  }
  dayCount += 1;
  return true;
}

function asText(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function parseInput(input: unknown): ComposeInput {
  if (!input || typeof input !== "object") throw new Error("Pedido inválido.");
  const data = input as Partial<ComposeInput>;
  const prompt = asText(data.prompt, MAX_PROMPT);
  if (prompt.length < 8) throw new Error("Descreva a tela em pelo menos uma frase.");
  const stage: StageId =
    typeof data.stage === "string" && ALLOWED_STAGES.has(data.stage as StageId)
      ? (data.stage as StageId)
      : "pessoal";
  const lineId =
    typeof data.lineId === "string" && ALLOWED_LINES.has(data.lineId)
      ? data.lineId
      : "studio";
  const skills = Array.isArray(data.skills)
    ? data.skills
        .filter((item): item is string => typeof item === "string" && ALLOWED_SKILLS.has(item))
        .slice(0, 6)
    : [];
  const agents = Array.isArray(data.agents)
    ? data.agents
        .filter((item): item is string => typeof item === "string" && ALLOWED_AGENTS.has(item))
        .slice(0, 8)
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

type SiaResult =
  | { kind: "ok"; screen: ScreenSpec }
  | { kind: "limited" }
  | { kind: "unavailable" };

async function trySia(input: ComposeInput, fallback: ScreenSpec): Promise<SiaResult> {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) return { kind: "unavailable" };
  if (!siaBudgetAvailable()) return { kind: "limited" };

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
        max_tokens: MAX_TOKENS,
      }),
      signal: AbortSignal.timeout(SIA_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error(`SIA compose failed: ${response.status}`);
      return { kind: "unavailable" };
    }

    const body = (await response.json()) as {
      choices?: { message?: { content?: string } }[];
    };
    const text = body.choices?.[0]?.message?.content ?? "";
    const parsed = extractJson(text);
    if (!parsed || typeof parsed !== "object") return { kind: "unavailable" };

    // Normalização mínima
    const data = parsed as Record<string, unknown>;
    return { kind: "ok", screen: {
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
    } };
  } catch (err) {
    console.error("SIA error", err instanceof Error ? err.message : "unknown");
    return { kind: "unavailable" };
  }
}

export const composeWithSia = createServerFn({ method: "POST" })
  .validator((input: unknown) => parseInput(input))
  .handler(async ({ data }) => {
    const fallback = composeAtelier(data);
    let limited = false;
    try {
      const result = await trySia(data, fallback);
      if (result.kind === "ok") return { source: "sia" as const, screen: result.screen, note: "" };
      limited = result.kind === "limited";
    } catch (error) {
      console.error("SIA compose error", error instanceof Error ? error.message : "unknown");
    }
    return {
      source: "atelier" as const,
      screen: fallback,
      note: limited
        ? "Limite de uso do orquestrador remoto atingido por agora. O ateliê compôs esta tela com o corpus da linha."
        : "Orquestrador remoto indisponível. O ateliê compôs esta tela com o corpus da linha.",
    };
  });

export const STAGE_ORDER = STAGES;
