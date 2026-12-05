export type StageId = "pessoal" | "vitrine" | "governanca" | "vendas";

export type ComposeInput = {
  prompt: string;
  lineId: string;
  stage: StageId;
  skills: string[];
  agents: string[];
};

export type Kpi = { label: string; value: string; hint: string };
export type Pulse = { label: string; value: number };
export type ScreenRow = { name: string; status: string; owner: string; next: string };

export type ScreenSpec = {
  title: string;
  subtitle: string;
  kpis: Kpi[];
  pulse: Pulse[];
  rows: ScreenRow[];
  sources: string[];
  synthesis: string;
  closure: string;
  governance: string;
  offer: string;
};

export const GATE = "via Gate Aegis · GitHub";

export const STAGES: {
  id: StageId;
  label: string;
  hint: string;
  noun: string;
  closure: string;
}[] = [
  {
    id: "pessoal",
    label: "Pessoal",
    hint: "Intenção, voz e briefing do produtor",
    noun: "briefing",
    closure: "A origem pessoal fica registrada antes de qualquer oferta.",
  },
  {
    id: "vitrine",
    label: "Vitrine",
    hint: "Posicionamento, catálogo e peça de oferta",
    noun: "oferta",
    closure: "A vitrine só publica o que o contexto da linha já sustenta.",
  },
  {
    id: "governanca",
    label: "Governança",
    hint: "Repositório, segredo, compliance e gate",
    noun: "gate",
    closure: "Nada segue para a venda sem o carimbo do Gate Aegis.",
  },
  {
    id: "vendas",
    label: "Entrega de vendas",
    hint: "Proposta, fechamento e histórico único",
    noun: "entrega",
    closure: "A entrega de vendas herda o mesmo registro das estações anteriores.",
  },
];

export type Agent = {
  id: string;
  name: string;
  role: string;
  detail: string;
};

export const AGENTS: Agent[] = [
  {
    id: "arauto",
    name: "Arauto",
    role: "Orquestra",
    detail: "Lê o briefing e define a ordem dos outros agentes.",
  },
  {
    id: "lume",
    name: "LUME",
    role: "Tela",
    detail: "Compõe a tela, o painel e a mini-aplicação a partir do texto.",
  },
  {
    id: "metarag",
    name: "MetaRAG",
    role: "Contexto",
    detail: "Recupera o corpus da linha e escreve o fechamento.",
  },
  {
    id: "gate",
    name: "Gate Aegis",
    role: "GitHub",
    detail: "Valida repositório, segredo e o que pode ir à vitrine.",
  },
  {
    id: "kron",
    name: "Kron",
    role: "Registro",
    detail: "Grava o histórico da estação sem preenchimento manual.",
  },
  {
    id: "sentra",
    name: "SENTRA",
    role: "Risco",
    detail: "Segura compliance e o que não pode seguir para a venda.",
  },
  {
    id: "oferta",
    name: "Oferta",
    role: "Vendas",
    detail: "Monta a proposta com o catálogo do produtor.",
  },
];

// Nota: Nexus foi arquivado como agente (Unhobble + decisão 2026-12-03).
// Função absorvida pelo Arauto + skill career-gap-analyzer.
// Pode ser recriado no futuro como skill leve se necessário.
