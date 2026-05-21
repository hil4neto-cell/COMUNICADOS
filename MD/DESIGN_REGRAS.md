# Design, Layout E Consistência

Este arquivo define a direção visual da aplicação.

## Direção Visual

O produto é uma ferramenta operacional. Deve parecer simples, denso e confiável.

Regras:

- mobile first;
- interface clara, majoritariamente branca;
- azul principal: `#2e92ee`;
- fonte Montserrat local;
- textos compactos;
- cards com raio pequeno;
- listas escaneáveis;
- indicadores objetivos;
- evitar elementos decorativos sem função.

## Navegação

Barra inferior:

1. Campo.
2. Gerente.
3. Comunicação.
4. Gestão.

Cada item deve usar ícone e texto curto.

No desktop, a navegação pode virar lateral, mas deve manter a mesma ordem conceitual.

## Estrutura Das Telas

### Campo

Prioridade visual:

1. Município.
2. Botão `Solicitar Comunicado`.
3. Ocorrências abertas/pendentes.
4. Status de comunicação.
5. Pendências recebidas.
6. Ações da ocorrência.

Ocorrências iniciam compactas. Detalhes aparecem ao abrir.

### Gerente

Prioridade visual:

1. Título `Painel do Gerente`.
2. Subtítulo com foco em ocorrências por município.
3. Botão `Solicitar Comunicado`.
4. KPIs: abertas, sem previsão, fora do prazo.
5. Lista de municípios.
6. Pendências e cobranças.

### Comunicação

Prioridade visual:

1. Título `Comunicação`.
2. KPIs: pendentes, pedido alteração, publicados.
3. Fila ASCOM com pendentes primeiro.
4. Item indica se é comunicado ou nota.
5. Ações publicar e pedir alteração.

### Gestão

Prioridade visual:

1. Título `Gestão`.
2. KPIs gerais, incluindo fora do prazo e aguardando ASCOM.
3. Lista/cards de regionais.
4. Ao abrir regional, usar o mesmo padrão visual do Gerente.

## Indicadores

Usar indicadores compactos.

Permitidos:

- Abertas;
- Sem previsão;
- Fora do prazo;
- Aguardando ASCOM;
- Pendentes;
- Pedido alteração;
- Publicados;
- Fechadas.

Não usar `Operando` como KPI principal.

## Cards E Listas

Regras:

- não colocar card dentro de card;
- usar cards apenas para itens repetidos, ocorrências, municípios, regionais e modais;
- evitar grandes blocos explicativos;
- evitar textos que expliquem como usar a interface;
- manter alturas previsíveis para evitar saltos de layout;
- garantir que textos longos quebrem linha sem sobrepor botões.

## Botões

Regras:

- ação principal pode usar botão azul cheio;
- ações secundárias podem usar botão neutro;
- usar ícones de `lucide-react` quando fizer sentido;
- botões de confirmação dentro de inputs devem ser pequenos e alinhados à direita;
- não usar botões grandes de continuar/voltar no fluxo progressivo.

## Stepper Do Solicitar Comunicado

Regras:

- mostrar no máximo três etapas: anterior, atual e próxima;
- a etapa atual fica no centro quando possível;
- sem rolagem horizontal aparente;
- retorno por etapa anterior/seta pequena;
- respostas anteriores aparecem abaixo, não em tags acima do stepper.

## Header Mobile

No painel do Gerente, o bloco com título, subtítulo e botão principal pode ficar fixo/sticky no topo durante rolagem.

Regras:

- sem sombra pesada;
- sem divisórias fortes;
- não afastar demais a lista;
- manter texto curto.

## Texto E Fonte

- Fonte oficial: Montserrat local.
- Não usar Google Fonts externas.
- Não usar Material Symbols via CDN.
- Acentos devem aparecer corretamente em UTF-8.
- Sequências de mojibake em acentos são erro de codificação.

## Responsividade

Regras:

- layout deve funcionar em celular e desktop;
- barra inferior não pode cobrir ações importantes;
- conteúdo rolável deve ter espaço inferior suficiente;
- listas devem manter leitura clara em telas estreitas;
- números não devem estourar cards;
- texto de botão deve quebrar ou reduzir com elegância, nunca sobrepor ícone.

## Referência Stitch

O Stitch foi usado como referência visual inicial do painel do gerente.

Regra atual:

- preservar o Stitch como referência;
- implementar e ajustar no React atual;
- não copiar HTML gerado diretamente para produção;
- manter o design funcional, consistente e alinhado entre todos os painéis.

Detalhes: `MD/STITCH_BASELINE.md`.

## Proibições Visuais

Evitar:

- landing page;
- hero section;
- gradientes decorativos;
- excesso de cards grandes;
- cards aninhados;
- textos explicativos longos dentro da UI;
- paleta de uma cor só;
- layout que esconda conteúdo operacional importante.
