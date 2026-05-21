# Produto E Fluxos

Este arquivo define o funcionamento do produto e a relação entre as páginas.

## Definição Do Produto

COMUNICADOS é uma plataforma de gestão de ocorrências comunicáveis no abastecimento de água.

O comunicado é consequência da ocorrência. A plataforma organiza o ciclo completo:

1. Campo abre ou atualiza uma ocorrência.
2. Gerente acompanha municípios, opera ocorrências e solicita posicionamento ao Campo.
3. Comunicação revisa, publica ou pede alteração.
4. Gestão acompanha regionais e solicita posicionamento aos Gerentes.

## Escopo Correto

O produto não é um painel de controle operacional de ativos.

Não usar como foco:

- poço operando;
- ETA operando;
- sistema operando;
- contadores positivos de operação.

Usar como foco:

- ocorrência aberta;
- sem previsão;
- fora do prazo;
- aguardando ASCOM;
- pedido de alteração;
- nota de esclarecimento;
- fechamento/normalização.

## Perfis

### Campo

Perfil que trabalha no município.

Responsabilidades:

- solicitar comunicado;
- informar causa, situação, previsão e área afetada;
- atualizar ocorrência;
- responder pedido de alteração da Comunicação;
- informar normalização/fechamento;
- visualizar se o comunicado ou nota foi publicado.

### Gerente

Perfil que acompanha vários municípios.

Responsabilidades:

- enxergar o resumo dos municípios sob sua responsabilidade;
- abrir a visão do município quando precisar ver detalhes;
- operar a ocorrência com as mesmas ações do Campo;
- solicitar posicionamento ao Campo;
- responder cobranças da Gestão;
- criar nota de esclarecimento para Comunicação quando o prazo estourar.

### Comunicação / ASCOM

Perfil que revisa e publica.

Responsabilidades:

- ver fila de comunicados e notas;
- priorizar itens pendentes;
- publicar;
- pedir alteração quando faltar informação ou houver inconsistência;
- manter o Campo/Gerente cientes do status publicado.

### Gestão / Diretor

Perfil que acompanha por regional.

Responsabilidades:

- ver números agregados por regional;
- abrir uma regional e enxergar painel equivalente ao Gerente;
- solicitar posicionamento ao Gerente por previsão, atualização ou prazo;
- acompanhar `Aguardando ASCOM` no número geral.

### Admin

Perfil futuro.

Responsabilidades:

- gerir usuários, perfis, regionais, municípios, bairros, vínculos, causas, templates e regras do Supabase.

## Páginas E Relação Entre Elas

### Campo

Primeira tela operacional do município.

Elementos:

- título com nome do município;
- botão `Solicitar Comunicado`;
- lista compacta de ocorrências;
- status de comunicação em cada ocorrência;
- pendências recebidas;
- ações condicionais por status.

Ocorrências devem iniciar compactas. Detalhes aparecem ao abrir o item.

Ações mockadas dentro da ocorrência:

- `Enviar à ASCOM`: envia observação interna para Comunicação. Para Gerente, também permite nota de esclarecimento quando aplicável.
- `Previsão`: informa previsão estruturada em ocorrência sem previsão e resolve pendência de previsão destinada ao Campo.
- `Alterar previsão`: troca a previsão estruturada existente e resolve pendências de previsão ou prazo destinadas ao Campo.
- `Fechar`: pede confirmação antes de encerrar a ocorrência e resolve pendências abertas destinadas ao Campo.

Essas ações ficam dentro da ocorrência aberta, não no topo do painel.

Previsão usa dados estruturados, não texto livre. O texto exibido é derivado dos campos de previsão, seguindo a lógica do formulário `Solicitar Comunicado`.

### Gerente

Painel de municípios.

Elementos:

- KPIs: `Abertas`, `Sem previsão`, `Fora do prazo`;
- lista de municípios;
- cada município com contadores compactos;
- ação para abrir município;
- ações operacionais equivalentes ao Campo dentro da ocorrência;
- botão único `Solicitar posicionamento` dentro da ocorrência;
- resposta a cobranças da Gestão dentro da ocorrência;
- nota de esclarecimento dentro da ocorrência quando houver prazo estourado ou pedido de alteração da Comunicação.
- observações internas enviadas à ASCOM ficam vinculadas à ocorrência e aparecem para Comunicação.

### Comunicação

Fila ASCOM.

Elementos:

- KPIs: `Pendentes`, `Pedido alteração`, `Publicados`;
- KPIs funcionam também como filtros da fila;
- lista ordenada com pendentes primeiro;
- item de tipo `Comunicado` ou `Nota`;
- texto recebido;
- observação interna;
- ação `Editar texto` para texto final antes da publicação;
- ações `Publicar` e `Pedir alteração`.

Status permitidos:

- `Pendente`;
- `Publicado`;
- `Pedido de alteração`.

Não usar `Em edição`, `Devolvido`, `Aprovado`, `Arte gerada` ou similares nesta fase.

Editar texto não cria status próprio. A ASCOM salva o texto final no item e decide publicar ou pedir alteração mantendo apenas os três status permitidos.

### Gestão

Primeira tela da diretoria/gestão.

Elementos:

- cards/lista de regionais;
- números agregados de municípios, abertas, sem previsão, fora do prazo e aguardando ASCOM;
- ao clicar em uma regional, abrir painel equivalente ao Gerente filtrado por aquela regional;
- dentro da regional, `Solicitar posicionamento` cria pendência para o Gerente, não para o Campo.

## Fluxo Principal

```text
Campo cria ocorrência
  -> Comunicação recebe comunicado pendente
  -> Gerente acompanha município
  -> Gestão acompanha regional
  -> Comunicação publica ou pede alteração
  -> Campo/Gerente veem o status
  -> Ocorrência recebe atualizações até fechar
```

## Fluxo De Solicitação

`Solicitar Comunicado` sempre abre uma nova ocorrência comunicável.

Não usar o mesmo botão para atualizar ocorrência existente.

Fluxo resumido:

1. Selecionar município/localidade.
2. Escolher natureza: emergencial ou programada.
3. Escolher tipo de ocorrência.
4. Informar causa/detalhe.
5. Informar situação, quando aplicável.
6. Informar previsão ou motivo estruturado de ausência de previsão.
7. Informar área afetada.
8. Revisar prévia.
9. Enviar para Comunicação.

Detalhes completos: `MD/SOLICITAR_COMUNICADO_PLANO.md`.

## Fluxo De Pedido De Alteração

Quando Comunicação marcar `Pedido de alteração`:

1. O item continua não publicado.
2. A ocorrência deve mostrar alerta para Campo/Gerente.
3. Comunicação informa motivo estruturado e mensagem objetiva.
4. Campo vê a pendência com a mensagem da Comunicação quando for comunicado.
5. Gerente vê a pendência com a mensagem da Comunicação quando for nota de esclarecimento.
6. Campo ou Gerente ajusta a informação necessária.
7. Campo reenvia comunicado para ASCOM, ou Gerente ajusta a nota dentro da ocorrência.
8. Comunicação volta a ver como pendente ou publica.

Motivos estruturados permitidos:

- área afetada;
- previsão;
- causa;
- protocolo de energia;
- nota de esclarecimento;
- texto/linguagem;
- outro.

Quando Comunicação publica um item que tinha pedido de alteração, pendências abertas da Comunicação relacionadas ao item devem ser resolvidas.

Esse fluxo substitui `devolvido`.

## Fluxo De Cobrança

Cobrança é uma pendência operacional, não uma conversa solta.

Gerente pode solicitar posicionamento ao Campo:

- previsão;
- atualização;
- prazo estourado.

Gestão pode solicitar posicionamento ao Gerente:

- previsão;
- atualização;
- prazo estourado;
- posicionamento para nota de esclarecimento.

Comunicação pode cobrar Campo ou Gerente quando precisar de ajuste para publicar.

## Fluxo De Nota De Esclarecimento

Usar quando a ocorrência está fora do prazo ou exige posicionamento público adicional.

1. Gerente escreve a nota.
2. Nota entra na fila da Comunicação como item separado.
3. Comunicação publica ou pede alteração.
4. O status da nota deve ser visível para Gerente e Campo.
5. A nota fica vinculada à ocorrência.
6. Se a Comunicação pedir alteração, o Gerente ajusta a mesma nota e ela volta para a fila como `Pendente`.
7. Ao enviar ou ajustar nota, pendências compatíveis destinadas ao Gerente são resolvidas no mock local.

## Fluxo De Fechamento

1. Campo informa retorno/normalização.
2. Sistema pede confirmação simples.
3. Ocorrência sai da lista operacional aberta.
4. Pendências abertas destinadas ao Campo são resolvidas no mock local.
5. O histórico permanece para Gestão e relatórios.
6. Relatórios futuros calculam tempo até primeira previsão, tempo fora do prazo, tempo na ASCOM e tempo total da ocorrência.

## Indicadores

Indicadores válidos nesta fase:

- abertas;
- sem previsão;
- fora do prazo;
- aguardando ASCOM;
- pendentes na Comunicação;
- publicados;
- pedidos de alteração;
- fechadas.

Indicadores a evitar:

- operando;
- sistemas normais;
- ativos normais;
- qualquer contador que transforme a plataforma em sala de controle operacional.

## Relatórios Futuros

- ocorrências por município;
- ocorrências por regional;
- tipos de ocorrência mais frequentes;
- causas mais frequentes;
- bairros/áreas mais afetados;
- tempo até primeira previsão;
- tempo de resposta da Comunicação;
- tempo fora do prazo;
- tempo até fechamento;
- quantidade de pedidos de alteração;
- notas de esclarecimento publicadas;
- ranking de recorrência por município e causa.
