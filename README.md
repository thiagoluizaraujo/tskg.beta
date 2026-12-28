# Tasking • Site institucional

Abra index.html diretamente no navegador para visualizar. O site é estático e independente do banco e do servidor do aplicativo. Não requer instalação, compilação ou credenciais.

## Publicação futura

1. Publique apenas index.html, site.css, idiomas.js, site.js, galeria.css, galeria.js, historias.css, historias.js, movimento.css, movimento.js, profissional.js, profissional.css, robots.txt, sitemap.xml e assets/ na raiz de uma hospedagem estática. Preserve a estrutura e as licenças OFL.
2. Configure taskingai.com.br com HTTPS e redirecione www para o endereço canônico. Use os registros de DNS fornecidos pela hospedagem. Preserve os registros de e-mail.
3. O fluxo do beta usa `node .github/package.cjs . _site --beta` para direcionar os links do app e os documentos legais a https://qa.taskingai.app/ (Cloudflare Access). Em produção, o pacote sem essa opção mantém https://taskingai.app/. A API comercial é independente desses links.
4. Publique antes o app com POST /api/site/planos em https://taskingai.app. Configure o Resend apenas no servidor com EMAIL_TRANSPORTE=resend, RESEND_API_KEY e EMAIL_DE. O formulário de Solo e Equipe aceita o site em https://taskingai.com.br e https://www.taskingai.com.br. O contato geral continua por mailto. Para teste local, use o site em http://localhost:8080 e o app em http://localhost:3000 com transporte simulado. Abrir o arquivo diretamente não habilita envio. O telefone é opcional e encaminhado por e-mail ao comercial apenas após solicitação explícita. Não há disparo automático de WhatsApp.
5. Confira a disponibilidade do plano Free, a descrição dos recursos e os documentos legais no momento da publicação. Os exemplos de tarefas são ilustrativos, reiniciados ao recarregar. Não acessam microfone, IA ou contas reais.
6. Confira caminhos, HTTPS, cache, fontes, links externos, indexação e contato em celular e desktop após a publicação.

## Referências

Marca e fontes locais do diretório public do tasking-app. Conteúdo revisado com base nas alterações de interface, assistente, fila e planos disponíveis em 25/12/2026. O compartilhamento está sinalizado como futuro recurso Premium. Antes de publicar, confirme preços e limites em COBRANCA.md, public/planos.html e COMPARTILHAMENTO.md. As capturas diaria.png, semanal.png e mensal.png usam uma agenda fictícia em servidor isolado.
As histórias da família e do passeio são simulações com imagens geradas por IA, sem dados reais. Não apresentar como depoimentos. Agendas de saúde exigem autorização do titular. Pesquisa na conversa exige confirmação. Avisos pelo WhatsApp dependem da configuração do serviço. Os planos pessoais e profissionais aparecem abertos por padrão e podem ser recolhidos.

## Verificação local

Com Node.js, Playwright e Chromium disponíveis, execute `node --test tests/site.test.cjs`. Os testes não fazem parte da publicação. As histórias usam WebP em 640 e 1280 px. Os originais historia-*.png e horizonte.png podem ficar fora da hospedagem.

## Tema padrão

O site usa o fundo azul e o mascote original durante todo o dia. Os arquivos sazonais natal.css e assets/natal/ estão inativos e podem ser omitidos da publicação.

## Idiomas

Use o seletor no cabeçalho ou abra index.html?lang=pt, index.html?lang=en ou index.html?lang=es. O parâmetro tem prioridade sobre a preferência salva pelo seletor. As traduções de textos e interações ficam em idiomas.js. Ao editar uma frase em português, atualize também a chave correspondente. As capturas do aplicativo permanecem em português e os preços em reais.

## Tasking Profissional

As três cenas usam fotos geradas por IA e dados fictícios. A reserva, a lista de espera e as mensagens são simulações locais. A página de reservas e o WhatsApp dependem de ativação. Antes de publicar, confira as franquias, os pacotes de voz e a disponibilidade dos planos no catálogo vigente. Confira os preços de Solo, Equipe e do profissional adicional antes da publicação. Execute os testes de site com Playwright disponível no NODE_PATH.
