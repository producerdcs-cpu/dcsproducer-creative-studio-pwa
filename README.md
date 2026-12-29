# Dcs Producer® Creative Studio — Studio OS

**Fase 2** · Plataforma web do ecossistema Dcs Producer®

## Links oficiais

- Produção (Fase 2): https://dcsproducer-creative-studio-pwa.vercel.app
- Repositório: https://github.com/producerdcs-cpu/dcsproducer-creative-studio-pwa
- Portfólio Executivo: https://portfolio-layers-aegis-dh88.vercel.app/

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
| **Oferta** | Vendas |

Nexus foi arquivado como agente (função absorvida pelo Arauto + skill `career-gap-analyzer`). Pode ser recriado no futuro como skill leve se houver necessidade real de orquestração de APIs.

## Stack

- React 18 + TanStack Router / Start + Vite
- Tailwind CSS
- Zustand
- **Zod** (validação de formulários e imagens)
- Integração SIA GenAI (`composeWithSia`) com fallback local (atelier)
- Gate Aegis Pre-Send obrigatório

## Estações do Pipeline

Pessoal → Vitrine → Governança → Entrega de vendas

## Validação Zod (`src/lib/schemas.ts`)

| Schema | Uso |
|--------|-----|
| `composeInputSchema` | Pedido do Estúdio (prompt, stage, lineId, skills, agents) |
| `leadSchema` | Formulário de interesse da Vitrine |
| `imageFileSchema` | Upload de imagem (máx. 5 MB, JPEG/PNG/WebP/SVG) |
| `imageUrlSchema` | URL de imagem |
| `assetSchema` | Asset/evidência com título + imagem (arquivo ou URL) |

Helpers: `safeParseCompose`, `safeParseLead`, `safeParseAsset`.

### Exemplo — validação de imagem

```ts
import { imageFileSchema, assetSchema, safeParseAsset } from "@/lib/schemas";

// Arquivo
const fileResult = imageFileSchema.safeParse(fileInput.files?.[0]);

// Asset completo
const parsed = safeParseAsset({
  title: "Capa do case",
  lineId: "studio",
  stage: "vitrine",
  image: file, // ou imageUrl: "https://..."
});
if (!parsed.success) {
  console.error(parsed.error.errors[0]?.message);
}
```

## Gate Aegis

Todo push, merge e publicação passa pelo validador Pre-Send.  
Marca, NOTICE e LICENSE oficiais preservados.

## Deploy

Vercel — projeto existente `dcsproducer-creative-studio-pwa`

```bash
npm install
npm run dev
npm run build
```

---

**Dcs Producer®** · Engenharia de Software · Tecnologia · Gestão · Inovação

## Gate AEGIS
Evidence Pack e Labs 01–04 constam do registro de baseline de 3 de dezembro
de 2026 (`docs/governance/fase-1-baseline.md`), sem evidência vinculada neste
repositório. Brand: DcsProducer® Creative Studio.

Varredura de segredos dos repositórios públicos — verificação concluída em
5 de dezembro de 2026, somente leitura, no escopo lido/pesquisado. Limites:
leitura parcial, histórico completo de commits não varrido e estado vivo de
variáveis não verificado. Não é garantia de ausência total de segredos.

## Estado atual — Fase 2 em produção (13 de dezembro de 2026)

- Produção na Vercel servindo a Fase 2 (Studio OS), rotas Início, Estúdio,
  Pipeline e Vitrine abrindo sem login.
- “Compor com SIA” provado em **fallback local (Ateliê local)**. O caminho
  remoto SIA **não está provado**: depende de crédito na xAI. Ao retestar,
  conferir a linha de origem — “Origem: Orquestrador SIA (remoto)” indica
  chave funcionando; “Origem: Ateliê local (fallback)” indica fallback.
- Limites do endpoint SIA: 10 requisições/IP/hora e 100/dia (contadores em
  memória, mitigação — não é teto distribuído), listas permitidas e
  `max_tokens` 700.
- Nitro em versão RC aceito por Dcs em 11 de dezembro de 2026.

## Privacidade e uso
Aplicativo pessoal público sob governança AEGIS, sem login. O Estúdio envia o
pedido digitado à função de servidor apenas para compor a resposta; sem
crédito remoto, a composição é local (fallback). Não há coleta nem
armazenamento de dados pessoais nesta versão. O status exibido reflete
verificações datadas e com escopo declarado; não garante ausência total de
segredos, disponibilidade contínua ou certificação.
