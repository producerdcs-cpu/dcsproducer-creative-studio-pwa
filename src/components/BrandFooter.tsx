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
        scaffold pessoal público sob governança AEGIS. Nos arquivos públicos
        atuais não há login, formulário de coleta nem envio de dados pessoais.
        O status exibido reflete verificações datadas e com escopo declarado;
        não garante ausência total de segredos, disponibilidade contínua ou
        certificação. Se uma função passar a coletar dados, esta página será
        atualizada antes do uso.
      </p>
    </footer>
  );
}
