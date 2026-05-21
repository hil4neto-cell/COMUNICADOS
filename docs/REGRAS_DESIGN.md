# Regras De Design

## Direcao Principal

- Design mobile first, responsivo e supercompacto.
- A experiencia deve ser pratica, direta e operacional.
- Evitar telas confusas, excesso de cards, excesso de textos e blocos grandes.
- Desktop deve ser centralizado, com menu lateral fixo.
- Mobile deve usar barra inferior para navegacao principal.

## Fonte

- A fonte padrao da plataforma e Montserrat.
- Os arquivos da fonte devem ficar em `Public/fonts`.
- O CSS deve carregar a fonte por `@font-face`.
- Usar pesos com moderacao: 400, 500, 600 e 700.

## Margem De Seguranca

- Todas as telas devem ter margem interna suficiente para evitar conteudo colado nas bordas.
- Mobile deve usar margem lateral minima de 14px.
- Desktop deve centralizar o conteudo e limitar largura maxima.
- Elementos fixos, como barra inferior, nao podem cobrir conteudo importante.

## Tipografia

- Textos devem ser medios ou pequenos.
- Header deve ser simples e baixo.
- Evitar titulos gigantes.
- Titulos de pagina devem ficar entre 22px e 28px.
- Titulos de secao devem ficar entre 15px e 17px.
- Textos auxiliares devem ficar entre 11px e 13px.

## Painel Do Gerente

- A lista de municipios deve aparecer como lista compacta.
- Cada municipio deve mostrar pequenos numeros de:
  - sistemas operando;
  - sistemas parados;
  - sistemas que nao retornaram no prazo.
- Ao clicar no municipio, a linha deve expandir com mais detalhes.
- Detalhes expandidos podem mostrar previsao, ultima atualizacao, sistemas parciais, sem previsao e acoes rapidas.
- Nao mostrar todos os detalhes de todos os municipios ao mesmo tempo.

## Navegacao

- Desktop: menu lateral fixo.
- Mobile: barra inferior.
- O menu mobile nao deve ocupar espaco no topo.
- A acao principal deve aparecer perto do topo da tela.

## Componentes

- Cards devem ter raio maximo de 8px.
- Tabelas devem ser evitadas no mobile.
- Listas compactas sao preferidas para operacao.
- Botao principal deve ser claro, mas nao exagerado.
- Badges e contadores devem ser pequenos e objetivos.

