# Layout Base Mobile First

## Decisao

O layout padrao da plataforma sera mobile first, compacto e responsivo. A tela pequena define a ordem das informacoes. Desktop apenas amplia a area disponivel, sem criar um fluxo diferente.

## Pagina Base

Toda pagina operacional deve seguir esta estrutura:

1. Barra superior.
2. Contexto da pagina.
3. Acao principal.
4. Resumo rapido.
5. Conteudo principal.
6. Conteudo secundario.
7. Navegacao.

## Mobile

No mobile, a ordem deve ser:

1. Topo compacto com nome da tela e usuario/perfil.
2. Acao principal visivel.
3. Indicadores principais em linha rolavel ou grade de 2 colunas.
4. Lista principal em formato de blocos compactos.
5. Filtros recolhidos.
6. Navegacao inferior ou menu compacto.

Regras:

- Nada deve depender de menu lateral fixo.
- A acao principal deve estar sempre facil de encontrar.
- Tabelas devem virar listas com pares rotulo/valor.
- Formularios devem ter uma coluna.
- Campos longos devem quebrar linha sem estourar o layout.
- Botoes devem ser confortaveis para toque.

## Desktop

No desktop, a mesma pagina pode expandir para:

1. Menu lateral fixo.
2. Topbar horizontal.
3. Indicadores em grade.
4. Conteudo principal em tabela ou lista densa.
5. Painel lateral para detalhes, filtros ou pendencias.

Regras:

- Desktop nao deve introduzir acoes que nao existam no mobile.
- Desktop pode mostrar mais informacoes ao mesmo tempo.
- Tabelas sao permitidas, mas precisam ter equivalente mobile.
- Paineis laterais devem virar blocos abaixo do conteudo no mobile.

## Layout Recomendado Para A Primeira Pagina

Primeira pagina escolhida: painel do gerente.

Decisao visual: o painel do gerente deve ser supercompacto. Municipios aparecem em lista, com contadores pequenos e expansao por clique. Nao exibir todos os detalhes de todos os municipios ao mesmo tempo.

### Mobile

Estrutura:

1. Topo: `Comunicados` + perfil `Gerente`.
2. Botao principal: `Solicitar comunicado`.
3. Resumo: `Operando`, `Parados`, `Sem previsao`.
4. Lista compacta de municipios atendidos.
5. Cada municipio mostra:
   - nome;
   - quantidade de sistemas;
   - operando;
   - parados;
   - fora do prazo.
6. Ao tocar no municipio, a linha expande com detalhes e acoes.
7. Rodape com navegacao: `Inicio`, `Ocorrencias`, `Comunicados`, `Perfil`.

### Desktop

Estrutura:

1. Menu lateral.
2. Topbar com titulo e acao principal.
3. Cards compactos de resumo.
4. Coluna principal com municipios.
5. Coluna lateral com pendencias e ocorrencias recentes.
6. Fila resumida de comunicados abaixo.

## Padrao De Replicacao

Depois que o painel do gerente estiver definido e aprovado, o mesmo padrao sera replicado para:

- painel do encarregado;
- fila da comunicacao;
- dashboard da gestao;
- detalhes do municipio;
- detalhes do sistema;
- detalhe da ocorrencia.
