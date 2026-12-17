# Ficha de Rua — Cyberpunk RED / Owlbear Rodeo

Protótipo independente de ficha em português, pensado para popover e telas pequenas. Não reproduz a ficha oficial, textos longos ou ilustrações protegidas. Não afiliado à R. Talsorian Games nem ao Owlbear Rodeo.

## Recursos

- Identidade editável, os dez atributos oficiais (INT, REF, DEX, TECH, COOL, WILL, LUCK, MOVE, BODY, EMP), PV, humanidade, sorte, armadura, armas, equipamento, notas e perícias cadastradas manualmente.
- Teste manual de perícia: 1d10 + atributo escolhido + nível + modificador. Resultado natural 10 soma um d10 adicional; natural 1 subtrai um d10 adicional. O dado adicional não encadeia.
- Várias fichas locais, salvamento automático no `localStorage`, exportação e importação JSON.
- A integração importa o SDK oficial `@owlbear-rodeo/sdk` e informa quando o iframe está conectado ao Owlbear; a ficha continua funcional no navegador independente.
- CSS responsivo, campos e botões dimensionados para toque e sem fontes, imagens ou serviços externos obrigatórios.

## Executar e testar

Requer Node.js 20+ e Corepack/pnpm.

```sh
corepack pnpm install
corepack pnpm test
corepack pnpm build
corepack pnpm dev
```

A build estática fica em `dist/`. O script `test` valida a lista de atributos, a soma normal, os resultados 1/10 sem cascata e o validador de backup.

## Instalação no Owlbear Rodeo

1. Hospede **o conteúdo de `dist/`**, sem renomear arquivos, num endereço HTTPS. Não é necessário colocar a extensão na raiz do domínio: o manifesto e o ícone usam caminhos relativos (`./index.html`, `./icon.svg`), e o HTML da build usa base relativa.
2. No Owlbear Rodeo, abra o gerenciamento de extensões e adicione o endereço HTTPS completo do `manifest.json` hospedado.
3. Abra uma sala e use a ação **Ficha de Rua**. No Android, o tamanho do popover pode depender da versão e do navegador; a interface se adapta à largura disponível.

O ZIP inclui o projeto e a pasta `dist/` pronta para hospedar. Ele não é, sozinho, um endereço web instalável: a extensão do Owlbear precisa buscar o manifesto por HTTPS. Este protótipo não foi publicado nem implantado em hospedagem.

## Dados e limites

As fichas ficam no armazenamento local do navegador/perfil do dispositivo que abriu a extensão. Não há backend, conta, sincronização entre jogadores ou backup automático. Isso não garante privacidade: pessoas com acesso ao dispositivo/perfil podem ver os dados; limpe os dados do site com cuidado, pois isso pode apagá-los. Exporte o JSON para uma cópia e importe no outro dispositivo. A importação substitui as fichas locais atuais após confirmação.

A rolagem é local e não publica resultados no chat do Owlbear. O conteúdo de perícias é deliberadamente manual; não há lista oficial incorporada. Valores, pontos, armas e equipamentos não são validados contra todos os casos das regras. O teste implementa apenas o procedimento especificado neste protótipo e não substitui o livro de regras.

## Referências de integração

- [Manifesto oficial Owlbear Rodeo](https://docs.owlbear.rodeo/extensions/reference/manifest/)
- [Instalação do SDK oficial](https://docs.owlbear.rodeo/extensions/tutorial-hello-world/install-the-sdk/)
- [Cyberpunk RED — Edgerunners Mission Kit / folha de referência](https://rtalsoriangames.com/wp-content/uploads/2024/07/RTG-CPR-DLC-Edgerunner-Folio.pdf) (consultada apenas para referência de regras; nenhum conteúdo de ficha oficial foi copiado).
