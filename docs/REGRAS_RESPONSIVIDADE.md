# Regras De Responsividade

## Regra Obrigatoria

Toda a plataforma deve seguir mobile first e ser responsiva para mobile, tablet e desktop.

O desenho deve comecar pela tela pequena. Depois o layout deve expandir para tablet e desktop sem mudar o fluxo principal.

Isso vale para todas as telas:

- login;
- painel do gerente;
- painel do encarregado;
- fila da comunicacao;
- dashboard da gestao;
- formularios de ocorrencia;
- selecao de bairros;
- revisao de comunicado;
- geracao de arte;
- relatorios.

## Breakpoints Minimos

As telas devem ser avaliadas pelo menos nestas larguras:

- 360px: celular pequeno.
- 390px: celular comum.
- 768px: tablet.
- 1024px: notebook.
- 1366px ou mais: desktop.

## Regras Para Mobile

- Mobile e a base da experiencia, nao uma adaptacao posterior.
- Menu lateral deve virar navegacao compacta ou superior.
- Tabelas largas devem virar lista, agrupamento ou rolagem horizontal controlada.
- Botoes principais devem ficar visiveis e tocaveis.
- Alvos de toque devem ter tamanho confortavel.
- Textos nao podem quebrar layout, sobrepor componentes ou sair da tela.
- Filtros devem ser recolhiveis quando ocuparem espaco excessivo.
- Formularios devem ser de uma coluna.
- Acoes perigosas ou definitivas devem exigir confirmacao clara.

## Regras Para Desktop

- Desktop deve ser uma expansao da experiencia mobile.
- Usar melhor a largura disponivel, sem esticar textos longos demais.
- Priorizar tabelas, listas densas e filtros laterais quando fizer sentido.
- Evitar cards gigantes com pouca informacao.
- Dashboards devem permitir leitura rapida de indicadores e pendencias.

## Componentes

- Todo componente reutilizavel deve aceitar uso em telas estreitas.
- Campos com texto longo devem prever quebra, truncamento ou layout alternativo.
- Modais devem caber em mobile; quando ficarem grandes, devem virar tela ou drawer.
- Barras de acao devem permanecer acessiveis sem cobrir conteudo importante.
- Formularios longos devem ser divididos por blocos claros.

## Validacao

Antes de considerar uma tela pronta:

- testar em mobile e desktop;
- verificar se textos cabem;
- verificar se botoes continuam acessiveis;
- verificar se tabelas nao quebram a pagina;
- verificar se a tela funciona sem zoom manual;
- verificar se o usuario consegue concluir o fluxo principal.
