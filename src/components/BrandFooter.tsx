export function BrandFooter() {
  return (
    <footer className="border-t border-[#333] px-4 py-4 text-center text-xs text-[#666] space-y-2">
      <p>
        <span className="text-[#D4AF37]">DcsProducer®</span>
        <span className="mx-2">·</span>
        Creative Studio
      </p>
      <p className="max-w-lg mx-auto leading-relaxed">
        <strong className="text-[#999]">Privacidade e uso.</strong> Este é um
        scaffold pessoal público sob governança AEGIS, sem login. O estado do
        app fica salvo no seu navegador (localStorage). Ao usar “Compor com
        SIA” no Estúdio, o texto que você digitar pode ser enviado à xAI para
        gerar a tela quando o orquestrador remoto estiver ativo; sem ele, a
        composição é feita pelo ateliê local. Não digite dados pessoais ou
        sensíveis no prompt. O status exibido reflete verificações datadas e
        com escopo declarado; não garante ausência total de segredos,
        disponibilidade contínua ou certificação. Se uma função passar a
        coletar dados além disso, esta página será atualizada antes do uso.
      </p>
    </footer>
  );
}
