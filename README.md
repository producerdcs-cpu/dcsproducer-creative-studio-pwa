# Dcs Producer® Creative Studio — Studio OS

**Fase 2** · Plataforma web do ecossistema Dcs Producer®

Centraliza produção, CRM de produção, Studio IA, Flow, MetaRAG Corpus, Vitrine, Governança (Gate Aegis) e Entrega.

## Agentes SIA ativos (pós Unhobble)

| Agente | Papel |
|--------|-------|
| **Arauto** | Orquestrador único |
| **LUME** | Compõe tela |
| **MetaRAG** | Contexto / RAG / Corpus |
| **Gate Aegis** | Governança e segurança |
| **Kron** | Registro |
| **SENTRA** | Risco e compliance |

Nexus foi arquivado como agente (função absorvida pelo Arauto + skill `career-gap-analyzer`). Pode ser recriado no futuro como skill leve se houver necessidade real de orquestração de APIs.

## Stack

- React 18 + TanStack Router 1.171 / Start 1.170.1 + Vite 8
- Tailwind CSS
- Better Auth + PGlite
- Integração SIA GenAI (composeWithSia) com fallback local
- Gate Aegis Pre-Send obrigatório
- Deploy na Vercel via Nitro (o app deixa de ser puramente estático: SSR + server functions)

## Estações do Pipeline

Pessoal → Vitrine → Governança → Entrega de vendas

## Gate Aegis

Todo push, merge e publicação passa pelo validador Pre-Send.  
Marca, NOTICE e LICENSE oficiais preservados.

## Deploy

Vercel — projeto existente `dcsproducer-creative-studio-pwa`

---

**Dcs Producer®** · Engenharia de Software · Tecnologia · Gestão · Inovação
