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

## Privacidade e uso
Este é um scaffold pessoal público sob governança AEGIS. Nos arquivos públicos
atuais não há login, formulário de coleta nem envio de dados pessoais. O
status exibido reflete verificações datadas e com escopo declarado; não
garante ausência total de segredos, disponibilidade contínua ou certificação.
Se uma função passar a coletar dados, esta página será atualizada antes do uso.
