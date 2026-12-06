import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { ScreenSpec, StageId } from "@/lib/domain";

export type StudioRun = {
  id: string;
  createdAt: number;
  prompt: string;
  lineId: string;
  stage: StageId;
  skills: string[];
  agents: string[];
  source: "sia" | "atelier";
  screen: ScreenSpec;
};

export type PipelineCard = {
  id: string;
  title: string;
  lineId: string;
  stage: StageId;
  summary: string;
  skills: string[];
  agents: string[];
  rag: string;
  ragClosed: boolean;
  updatedAt: number;
};

export type Lead = {
  id: string;
  name: string;
  org: string;
  lineId: string;
  message: string;
  createdAt: number;
};

const SEED_TIME = Date.UTC(2026, 10, 28);

const SEED_CARDS: PipelineCard[] = [
  {
    id: "seed-pessoal",
    title: "Voz do produtor no estúdio",
    lineId: "studio",
    stage: "pessoal",
    summary: "Briefing de marca e intenção antes de qualquer tela ir à vitrine.",
    skills: ["brand", "gap"],
    agents: ["arauto", "lume", "kron"],
    rag: "Origem pessoal registrada. A vitrine ainda não herda este briefing.",
    ragClosed: false,
    updatedAt: SEED_TIME,
  },
  {
    id: "seed-vitrine",
    title: "Oferta MedBeds",
    lineId: "medbeds",
    stage: "vitrine",
    summary: "Peça de catálogo da linha MedBeds, ainda sem proposta fechada.",
    skills: ["cpq", "brand"],
    agents: ["lume", "oferta", "metarag"],
    rag: "A vitrine lê a narrativa do produto. O gate da linha segue em aberto.",
    ragClosed: false,
    updatedAt: SEED_TIME,
  },
  {
    id: "seed-gate",
    title: "Manifesto AEGIS",
    lineId: "aegis",
    stage: "governanca",
    summary: "Repositório permanece privado até o gate marcar o que pode ser público.",
    skills: ["pre-send", "rag-sst"],
    agents: ["gate", "sentra", "kron"],
    rag: "Governança em revisão no GitHub. A entrega de vendas espera o carimbo.",
    ragClosed: false,
    updatedAt: SEED_TIME,
  },
];

const ORDER: StageId[] = ["pessoal", "vitrine", "governanca", "vendas"];

type DeskState = {
  runs: StudioRun[];
  cards: PipelineCard[];
  leads: Lead[];
  addRun: (run: StudioRun) => void;
  addCard: (card: Omit<PipelineCard, "id" | "updatedAt" | "ragClosed">) => void;
  advance: (id: string) => void;
  closeRag: (id: string) => void;
  removeCard: (id: string) => void;
  addLead: (lead: Omit<Lead, "id" | "createdAt">) => void;
};

export const useDesk = create<DeskState>()(
  persist(
    (set) => ({
      runs: [],
      cards: SEED_CARDS,
      leads: [],
      addRun: (run) => set((state) => ({ runs: [run, ...state.runs].slice(0, 12) })),
      addCard: (card) =>
        set((state) => ({
          cards: [
            {
              ...card,
              id: crypto.randomUUID(),
              ragClosed: false,
              updatedAt: Date.now(),
            },
            ...state.cards,
          ],
        })),
      advance: (id) =>
        set((state) => ({
          cards: state.cards.map((card) => {
            if (card.id !== id) return card;
            const index = ORDER.indexOf(card.stage);
            const next = ORDER[Math.min(index + 1, ORDER.length - 1)];
            return {
              ...card,
              stage: next,
              ragClosed: next === card.stage ? card.ragClosed : false,
              updatedAt: Date.now(),
            };
          }),
        })),
      closeRag: (id) =>
        set((state) => ({
          cards: state.cards.map((card) => {
            if (card.id !== id) return card;
            const note =
              " Fechamento GenAI RAG: pessoal, vitrine, governança e entrega de vendas leem o mesmo registro.";
            return {
              ...card,
              stage: "vendas",
              ragClosed: true,
              rag: card.rag.includes("Fechamento GenAI RAG") ? card.rag : `${card.rag}${note}`,
              updatedAt: Date.now(),
            };
          }),
        })),
      removeCard: (id) => set((state) => ({ cards: state.cards.filter((card) => card.id !== id) })),
      addLead: (lead) =>
        set((state) => ({
          leads: [
            { ...lead, id: crypto.randomUUID(), createdAt: Date.now() },
            ...state.leads,
          ].slice(0, 8),
        })),
    }),
    {
      name: "dcs-creative-studio-v1",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);

export function nextStage(stage: StageId): StageId | null {
  const index = ORDER.indexOf(stage);
  if (index < 0 || index >= ORDER.length - 1) return null;
  return ORDER[index + 1];
}
