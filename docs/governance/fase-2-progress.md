# Fase 2 — Progresso Studio OS

**Branch:** `fase-2-studio-os`  
**Última atualização:** 2026-12-07

## Já no repositório

- [x] README.md — visão Studio OS
- [x] docs/governance/fase-1-baseline.md
- [x] src/lib/domain.ts — agentes SIA sem Nexus (Unhobble)
- [x] src/lib/store.ts — pipeline, runs e desk
- [x] src/lib/compose.functions.ts — SIA GenAI + fallback atelier
- [x] NOTICE + LICENSE preservados

## Agentes ativos

| Agente | Papel |
|--------|-------|
| Arauto | Orquestrador único |
| LUME | Compõe tela |
| MetaRAG | Contexto / RAG |
| Gate Aegis | Governança |
| Kron | Registro |
| SENTRA | Risco |
| Oferta | Vendas |

Nexus arquivado como agente.

## Próximos arquivos do core

- [ ] src/routes/estudio.tsx
- [ ] src/routes/pipeline.tsx
- [ ] src/routes/vitrine.tsx
- [ ] src/components/chrome.tsx
- [ ] src/components/landing.tsx
- [ ] Ajustes package.json + stack TanStack

## Decisões de governança

- Marca Dcs Producer® Creative Studio mantida
- Gate Aegis Pre-Send obrigatório
- Deploy continua no projeto Vercel existente
- Nenhum repositório novo
