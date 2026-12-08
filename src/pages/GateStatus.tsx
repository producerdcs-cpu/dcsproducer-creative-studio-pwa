import { StatusCard } from "../components/StatusCard";

export function GateStatus() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium text-gold">Gate AEGIS Pre-Send</h2>
      <StatusCard
        title="Segurança (Pilar 08)"
        items={[
          { label: "Repositórios de núcleo Private", status: "OK" },
          { label: "Secrets locais (sandbox)", status: "OK" },
          { label: "Varredura de segredos dos repositórios públicos — verificação concluída em 5 de dezembro de 2026, somente leitura, no escopo lido/pesquisado. Limites: leitura parcial, histórico completo de commits não varrido e estado vivo de variáveis não verificado. Não é garantia de ausência total de segredos.", status: "OK" },
          { label: "Lab 02 Security Gate — registro de baseline de 3 de dezembro de 2026; evidência não vinculada nesta página", status: "REGISTRADO" },
          { label: "Tesseract (privado)", status: "OK" },
        ]}
      />
      <StatusCard
        title="Observability + Labs"
        items={[
          { label: "Lab 01 Observability + RAG — registro de baseline de 3 de dezembro de 2026; evidência não vinculada nesta página", status: "REGISTRADO" },
          { label: "Labs 03 e 04 (service layer) — registro de baseline de 3 de dezembro de 2026; evidência não vinculada nesta página", status: "REGISTRADO" },
          { label: "Ponte Tesseract nos 4", status: "OK" },
          { label: "Registry production_ready (serviço)", status: "OK" },
        ]}
      />
      <StatusCard
        title="Fase 1 — Creative Studio"
        items={[
          { label: "Definition of Done", status: "OK" },
          { label: "Scaffold PWA", status: "OK" },
          { label: "Evidence Pack — registro de baseline de 3 de dezembro de 2026; evidência não vinculada nesta página", status: "REGISTRADO" },
          { label: "Deploy público", status: "OK" },
          { label: "Ícones 192/512", status: "OK" },
        ]}
      />
    </div>
  );
}
