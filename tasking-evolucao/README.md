# Tasking • Evolução

Protótipo independente em Next.js App Router, TypeScript e Tailwind CSS. Não publica no beta. Use Node.js 22 ou superior e npm.

```sh
npm ci
npm run dev -- --webpack --hostname 127.0.0.1 -p 3187
```

Abra http://127.0.0.1:3187. Para validar, execute `npm run check` e `npm run build`. Para servir o build, use `npm start`.

- app/globals.css define fontes, cores, espaçamento e movimento reduzido.
- components/agenda.tsx contém os cenários e o estado local. O horário é escolhido entre opções livres. Trocar de cenário reinicia a simulação.
- components/results.tsx reúne comparação, gráficos do exemplo Meu dia, etapas e confiança. Preencha approved somente com depoimentos autorizados, fonte e logotipo local. A seção de clientes fica oculta quando a lista está vazia.
- Entrar e Começar grátis levam ao aplicativo oficial. A demonstração não chama IA nem grava compromissos.
- As fontes e imagens vieram do site Tasking. As licenças das fontes acompanham os arquivos em public.

Teste manual em 390 e 1440 px: selecione Família, edite Comprar frutas para 15h30, confirme, conclua e reinicie. Confira o resumo móvel, arraste a comparação, alterne as etapas por teclado e valide o comportamento com movimento reduzido.

## Seções do site institucional

A prévia local em português reúne recursos, agenda diária/semanal/mensal, simulações profissionais, agenda compartilhada, planos, dúvidas e contato. Os textos de referência e os roteiros estão em components/content.json. Mantenha os preços e a disponibilidade em components/commercial.tsx alinhados com o site institucional.

A galeria usa capturas do site. Os exemplos profissionais são simulados. O formulário prepara um rascunho no aplicativo de e-mail do visitante, inclusive para Solo e Equipe. Não acessa a API comercial nem dispara e-mails ou WhatsApp.

Com o Chrome instalado e o servidor local na porta 3187, rode npm test em outro terminal. A suíte usa Playwright em 320, 390 e 1440 px. Para outra porta, defina BASE_URL.

Esta pasta é independente do site estático. O fluxo existente do GitHub Pages continua a empacotar apenas os arquivos estáticos originais.
