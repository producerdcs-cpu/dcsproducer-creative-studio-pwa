# DcsProducer® Creative Studio — PWA (Fase 1)

Scaffold do núcleo pessoal instalável sob governança AEGIS.

## Stack
- React 18 + Vite + TypeScript
- Tailwind CSS (cores oficiais da brand)
- vite-plugin-pwa (manifest + service worker)

## Como rodar local
```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deploy Vercel (HTTPS + instalar no celular)

1. Abra https://vercel.com/new no celular ou PC
2. Importe o repo `producerdcs-cpu/dcsproducer-creative-studio-pwa`
3. Framework: **Vite** · Build: `npm run build` · Output: `dist`
4. Deploy → copie a URL `https://….vercel.app`
5. No **Chrome Android**, abra a URL → menu **⋮** → **Instalar app** / **Adicionar à tela inicial**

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
