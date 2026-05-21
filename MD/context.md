# Contexto Do Projeto COMUNICADOS

Este é o arquivo principal da pasta `MD`. Em qualquer novo chat ou nova etapa do projeto, leia este arquivo primeiro para entender o estado atual e saber qual documento específico abrir depois.

## Projeto

- Pasta local: `C:\Users\HOME\Documents\comunicados`.
- URL local esperada: `http://localhost:3000/`.
- Acesso pelo celular: o Vite deve rodar com host `0.0.0.0`, permitindo abrir pelo IP do computador na mesma rede.
- Produto: plataforma web para gerir ocorrências de abastecimento de água e produzir comunicados institucionais rastreáveis.
- Marca visual: CAEMA.
- Fonte: Montserrat local.
- Estado atual: fluxo local/mockado para prototipação. O backend real deve ser Supabase direto, com Auth e RLS, sem configuração técnica exposta no Admin.

## Objetivo

Substituir o fluxo informal de WhatsApp por uma ferramenta que organize solicitação, acompanhamento, comunicação e gestão das ocorrências.

A plataforma deve:

- abrir ocorrências comunicáveis;
- organizar pedidos de comunicado para a ASCOM;
- permitir que Campo, Gerente, Comunicação e Gestão trabalhem sobre o mesmo registro;
- cobrar previsão, atualização, prazo e nota de esclarecimento;
- mostrar para cada perfil apenas o que faz sentido operacionalmente;
- gerar textos públicos em padrão institucional;
- preparar a base para relatórios e futura persistência no Supabase.

## Decisão Central

O produto não é centro de controle operacional de poços, ETAs ou sistemas.

O objeto principal é a ocorrência.

Não usar `operando` como KPI principal nem mostrar status positivo de ativo como foco da interface. Ativo, sistema, bairro e município são contexto da ocorrência.

## Navegação Vigente

Antes dos painéis, existe uma tela de login mockada, compacta, com marca CAEMA. Ela ainda não autentica no Supabase.

No mock, o perfil é definido pelo texto digitado no campo de e-mail:

- `campo`;
- `gerente`;
- `ascom`;
- `gestao`;
- `admin`.

Ao entrar como Admin, o app abre direto na tela Admin.

A barra inferior do Admin deve ser:

1. Campo.
2. Gerente.
3. Comunicação.
4. Gestão.
5. Admin.

Usuários comuns não devem ver esse menu completo.

Menus por perfil:

- Campo: `Ocorrências`, botão azul `+`, `Perfil`.
- Gerente: `Gerência`, botão azul `+`, `Perfil`.
- Gestão: `Gerências`, botão azul `+`, `Perfil`.
- ASCOM: `Comunicados`, botão azul `Pendentes`, `Perfil`.

Para ASCOM, o botão central não é `+`, porque a ASCOM não solicita comunicado; ela revisa a fila pendente.

A tela `Perfil` deve mostrar dados do usuário, e-mail, contato, vínculo, lista de contatos da equipe e botão `Sair do perfil`, voltando para o login mockado e limpando a rota atual.

A hierarquia de visualização é:

```text
Gestão/Diretor > Regionais > Gerente > Municípios > Campo
```

Na prática:

- Gestão vê regionais agrupando municípios.
- Ao clicar em uma regional, Gestão vê uma tela equivalente ao painel do gerente, filtrada pelos municípios daquela regional.
- Ao clicar em um município, abre a visão de Campo daquele município.
- Gerente vê diretamente os municípios sob sua responsabilidade.
- Campo vê as ocorrências do município selecionado.
- ASCOM vê a fila com comunicados e notas.
- Admin vê usuários, vínculos, território, possíveis duplicidades de bairros, formulário, comunicação e auditoria em mockup.
- Admin não deve exibir fonte de dados, ambiente, RLS, caminho de arquivo, chaves ou opção de trocar backend.
- Admin não aprova bairro para liberar fluxo; bairros duplicados são apenas saneamento cadastral.

## Rotas E Histórico

O app usa rotas por hash para funcionar bem no Vite local, no celular por IP e em deploy simples.

Exemplos:

- `#/campo?cidade=Pinheiro`;
- `#/gerente`;
- `#/comunicacao`;
- `#/gestao`;
- `#/gestao?regional=baixada`;
- `#/admin`;
- `#/solicitar?cidade=Pinheiro`.

Toda troca de painel principal deve gravar histórico. Ao clicar no botão voltar do navegador, o app deve retornar para a tela anterior.

## O Que Cada Usuário Vê

### Campo

Campo trabalha na visão do município.

Deve ver:

- ocorrências abertas ou que precisam de atualização;
- status do comunicado: `Pendente`, `Publicado` ou `Pedido de alteração`;
- pendências recebidas de Gerente, Gestão ou Comunicação;
- se o comunicado foi publicado pela Comunicação;
- se a ASCOM pediu alteração;
- ações para solicitar comunicado, atualizar informações, informar/alterar previsão, responder pedido de alteração e fechar ocorrência.

Quando a Comunicação marcar `Pedido de alteração`, Campo deve ver o motivo como pendência e reenviar a solicitação corrigida para a ASCOM.

### Gerente

Gerente vê municípios e entra no município para agir em uma ocorrência específica.

Deve ver:

- municípios atendidos;
- contadores de ocorrências abertas, sem previsão e fora do prazo;
- quantidade em `Aguardando ASCOM`;
- ao clicar no município, a lista de ocorrências daquele município;
- ao abrir a ocorrência, as mesmas ações operacionais do Campo;
- um botão adicional `Solicitar posicionamento`, para pedir retorno ao Campo;
- cobranças recebidas da Gestão dentro da ocorrência, quando existirem;
- nota de esclarecimento dentro da ocorrência, com status visível.

O botão `Solicitar posicionamento` é o mesmo para ocorrência atrasada, no prazo ou sem previsão. Internamente o sistema marca o tipo correto da pendência, mas o usuário não precisa escolher entre várias cobranças.

Quando Gerente solicita posicionamento, a pendência aparece no Campo dentro da ocorrência.

Quando Gestão solicita posicionamento ao Gerente, o Gerente responde dentro da ocorrência. A resposta resolve a pendência no mock local e mantém a hierarquia Gestão > Gerente > Campo.

Quando a ocorrência está fora do prazo, ou quando a Comunicação pede alteração em uma nota, o Gerente pode enviar ou ajustar uma nota de esclarecimento dentro da própria ocorrência. A nota entra na fila da ASCOM como `pendente`. Se for ajuste de nota, a pendência aberta da Comunicação para o Gerente é resolvida no mock local.

### ASCOM

ASCOM vê uma fila simples, com pendentes primeiro.

Status permitidos:

- `Pendente`;
- `Publicado`;
- `Pedido de alteração`.

Não usar `Em edição`, `Devolvido`, `Aprovado` ou outros estados intermediários nesta fase. A simplificação evita confusão.

A fila da ASCOM deve incluir:

- comunicados solicitados pelo Campo/Gerente;
- notas de esclarecimento enviadas pelo Gerente;
- itens com pedido de alteração aguardando correção.

ASCOM revisa texto, bairro, rua, localidade e área afetada antes de publicar. Essa revisão não depende da aba de Bairros do Admin.

Na fila da ASCOM, itens ainda não publicados podem abrir `Editar texto`. O editor altera o texto final do comunicado ou da nota no mock local sem criar novo status intermediário. Depois de salvar, o item continua como `Pendente` ou `Pedido de alteração` até a ASCOM publicar ou pedir ajuste.

Ao usar `Pedir alteração`, a ASCOM deve informar um motivo estruturado e uma mensagem objetiva. Motivos vigentes:

- área afetada;
- previsão;
- causa;
- protocolo de energia;
- nota de esclarecimento;
- texto/linguagem;
- outro.

A mensagem vira pendência para Campo quando o item for comunicado, e para Gerente quando o item for nota de esclarecimento. Ao publicar um item que estava com pedido de alteração, as pendências abertas da Comunicação relacionadas àquele item devem ser resolvidas.

### Gestão / Diretor

Gestão vê primeiro regionais.

Deve ver em número geral:

- ocorrências abertas;
- sem previsão;
- fora do prazo;
- `Aguardando ASCOM`.

Ao clicar na regional, Gestão vê o que o Gerente vê naquela regional. Ao clicar no município e abrir a ocorrência, Gestão pode usar o botão único `Solicitar posicionamento`; nesse caso a pendência vai para o Gerente, não diretamente para o Campo.

## Status Vigentes

### Ocorrência

- `aberta`: ocorrência em andamento com previsão ou acompanhamento normal.
- `sem_previsao`: ocorrência sem previsão válida.
- `fora_do_prazo`: ocorrência passou do prazo informado.
- `fechada`: ocorrência encerrada.

### Comunicação

- `pendente`: está na fila da ASCOM.
- `publicado`: ASCOM publicou o comunicado ou nota.
- `pedido_alteracao`: ASCOM pediu ajuste antes de publicar.

### Pendência Operacional

Tipos:

- `previsao`: alguém precisa informar previsão.
- `atualizacao`: alguém precisa atualizar a situação.
- `prazo`: prazo estourado precisa de posicionamento.
- `nota_esclarecimento`: precisa de nota textual para a Comunicação.

Origem:

- `gerente`;
- `gestao`;
- `comunicacao`.

Destino:

- `campo`;
- `gerente`.

Status:

- `aberta`;
- `resolvida`.

## Aguardando ASCOM

`Aguardando ASCOM` é o total de itens da Comunicação que ainda não estão publicados.

Conta como aguardando ASCOM:

- comunicado com status `pendente`;
- nota de esclarecimento com status `pendente`;
- item com `pedido_alteracao`, porque ainda não foi publicado.

Não confundir com ocorrência sem previsão. Uma ocorrência pode estar com previsão correta e ainda estar aguardando ASCOM.

## Nota De Esclarecimento

Quando uma ocorrência está fora do prazo, o Gerente deve poder escrever uma nota de esclarecimento para a Comunicação.

Fluxo:

1. Gerente entra no município.
2. Gerente abre a ocorrência.
3. Escreve um texto de posicionamento.
4. O sistema cria uma nota ligada à ocorrência.
5. A nota entra na fila da Comunicação como `Pendente`.
6. Comunicação revisa e publica, ou pede alteração.
7. Campo/Gerente devem conseguir ver se a nota foi publicada.
8. Se Comunicação pedir alteração, Gerente ajusta a mesma nota e reenvia para a ASCOM como `Pendente`.

Essa ação não deve voltar como seção separada no Painel do Gerente; deve ficar dentro da ocorrência.

## Solicitar Comunicado

`Solicitar Comunicado` sempre abre uma nova ocorrência comunicável.

Em perfis com menu inferior próprio, essa ação deve ser acessada pelo botão azul `+` do menu inferior, não por um botão grande no topo dos painéis.

Para atualizar uma ocorrência já aberta, o usuário deve entrar na ocorrência e usar ações de acompanhamento, como:

- informar previsão;
- alterar previsão;
- atualizar situação;
- responder pedido de alteração;
- marcar normalização/fechamento.

No mock atual, as ações do Campo/Gerente dentro da ocorrência devem abrir formulários curtos no próprio item:

- `Enviar à ASCOM`: envia observação interna para a Comunicação. Para Gerente, também permite enviar nota de esclarecimento quando aplicável.
- `Previsão`: registra previsão estruturada quando a ocorrência está sem previsão e resolve pendências abertas de previsão destinadas ao Campo.
- `Alterar previsão`: substitui a previsão estruturada existente e resolve pendências abertas de previsão ou prazo destinadas ao Campo.
- `Fechar`: exige confirmação simples antes de marcar a ocorrência como fechada e resolve pendências abertas destinadas ao Campo.

Previsão não deve ser texto livre. Deve seguir a mesma base do formulário `Solicitar Comunicado`: modo com previsão/sem previsão, data, horário e texto derivado para exibição. O banco deve guardar os campos estruturados e o texto final derivado.

Observação enviada à ASCOM não cria novo status e não vira texto público automaticamente. Ela aparece na fila da ASCOM como contexto vinculado à ocorrência/comunicado. Nota de esclarecimento continua como item publicável próprio.

Essas ações são mockadas e atualizam o estado local. Não substituem o fluxo `Solicitar Comunicado`, que continua exclusivo para abrir nova ocorrência comunicável.

O fluxo de solicitação deve ser progressivo e compacto. As regras detalhadas ficam em `MD/SOLICITAR_COMUNICADO_PLANO.md`.

## Motor De Texto

O motor de texto deve começar por regras e templates, não por IA livre.

O texto gerado deve:

- usar padrão institucional da CAEMA;
- evitar linguagem interna como "foi registrada uma ocorrência";
- separar causa técnica, situação operacional, previsão e área afetada;
- preservar acentos em UTF-8;
- mostrar datas sem ano para o público, mas calcular o ano internamente.

Detalhes ficam em `MD/MOTOR_TEXTO_TAXONOMIA.md` e `MD/VARIAVEIS_SOLICITAR_COMUNICADO.md`.

## Arquivos De Código Importantes

- `src/types/domain.ts`: tipos principais do domínio.
- `src/data/mockData.ts`: dados locais de regionais, municípios, ocorrências, pendências e notas.
- `src/lib/summaries.ts`: cálculos de resumo por município/regional.
- `src/App.tsx`: estado principal e troca de telas.
- Rotas atuais ficam em `src/App.tsx`, usando hash e History API.
- `src/features/auth/LoginView.tsx`: tela de login mockada; o e-mail digitado define o perfil de teste.
- `src/features/campo/FieldView.tsx`: visão do Campo.
- `src/features/gerente/ManagerView.tsx`: painel do Gerente e modo de Gestão ao entrar em regional.
- `src/features/gestao/ManagementView.tsx`: visão inicial de regionais.
- `src/features/comunicacao/CommunicationView.tsx`: fila ASCOM.
- `src/features/admin/AdminView.tsx`: tela Admin mockada com usuários, vínculos, território, duplicidades de bairros, formulário, comunicação e auditoria.
- `src/features/ocorrencias/OccurrenceList.tsx`: lista de ocorrências.
- `src/index.css`: layout, responsividade e componentes visuais.
- `vite.config.ts`: porta `3000` e host `0.0.0.0`.

## Pasta MD

Esta pasta guarda o contexto do projeto. O usuário pretende remover ou excluir a pasta antes de deploy por segurança e limpeza.

Onde está cada contexto específico:

- `context.md`: mapa principal do projeto, navegação vigente, papéis, status e índice da pasta `MD`.
- `PRODUTO_FLUXO.md`: regra de produto, fluxo por usuário, hierarquia Gestão > Gerente > Municípios e relação entre páginas.
- `SOLICITAR_COMUNICADO_PLANO.md`: comportamento detalhado da tela Solicitar Comunicado.
- `VARIAVEIS_SOLICITAR_COMUNICADO.md`: variáveis aceitas no formulário, matrizes por tipo de ocorrência e campos condicionais.
- `MOTOR_TEXTO_TAXONOMIA.md`: taxonomia de causas/situações e regras para gerar texto público.
- `DADOS_SUPABASE.md`: modelo futuro de dados, enums, tabelas e RLS.
- `DESIGN_REGRAS.md`: regras visuais, layout, responsividade, navegação e consistência entre painéis.
- `ESTADO_TECNICO.md`: estrutura do código, comandos, dependências e estado técnico atual.
- `MEMORY_TREE.md`: árvore de decisões vigentes, com o que deve e não deve voltar.
- `REGRA_DE_MEMORIA.md`: regra para registrar novas decisões na documentação.
- `STITCH_BASELINE.md`: como usar referências do Stitch sem quebrar o React atual.

## Pasta TESTES

Existe uma pasta separada chamada `TESTES`, fora da pasta `MD`, para validar o produto.

Arquivos:

- `TESTES/README.md`: como usar a pasta de testes.
- `TESTES/FLUXO_COMPLETO_TESTE.md`: roteiro manual ponta a ponta.
- `TESTES/MATRIZ_COBERTURA.md`: cobertura funcional, parcial e pendente.
- `TESTES/DADOS_DE_TESTE.md`: dados mockados usados nos testes.

## Pasta PLANOS

Existe uma pasta separada chamada `PLANOS`, fora da pasta `MD`, para planos de execução.

Arquivos:

- `PLANOS/SUPABASE_E_DADOS_REAIS.md`: plano para estruturar Supabase direto, sair do mock local e testar com dados reais sem expor infraestrutura no Admin.
- `PLANOS/TELA_ADMIN.md`: plano da tela Admin, incluindo usuários, vínculos, regionais, municípios, duplicidades de bairros, formulário, comunicação e auditoria.
- `PLANOS/ROTAS_E_HISTORICO.md`: estratégia de rotas por hash e comportamento do botão voltar do navegador.

## Comandos

Na pasta `C:\Users\HOME\Documents\comunicados`:

```powershell
npm.cmd run dev
npm.cmd run build
```

Para rodar no celular pela mesma rede:

```powershell
npm.cmd run dev -- --host 0.0.0.0 --port 3000
```

No PowerShell, usar `npm.cmd`, não `npm`, para evitar bloqueio de política de execução do Windows.

## Regras De Continuidade

- Antes de implementar, verificar se a mudança altera algum documento `MD`.
- Se alterar fluxo, produto, status, design ou dado, atualizar o documento específico e o `context.md` quando necessário.
- A documentação vigente deve prevalecer sobre decisões antigas da conversa.
- Não reintroduzir termos antigos como `Encarregado`, `Em edição`, `Devolvido` ou KPI `operando`.
- Manter todos os painéis alinhados entre si.
