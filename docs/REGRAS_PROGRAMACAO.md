# Regras De Programacao

## Base Tecnica

- Usar React, TypeScript e Vite.
- Manter componentes pequenos e reutilizaveis.
- Preferir dados tipados e validacoes com Zod quando houver formulario.
- Separar regras de dominio da camada visual.
- Evitar dependencias pesadas sem necessidade clara.

## Responsividade

- Toda tela deve nascer mobile first e responsiva.
- Nao criar layout que funcione apenas em desktop.
- Usar CSS responsivo, grid/flex, limites de largura e quebras planejadas.
- Evitar valores fixos que quebrem em celulares.
- Testar visualmente mobile e desktop antes de marcar uma tela como concluida.

## Performance

- Evitar carregar dados desnecessarios.
- Usar paginacao, filtros e consultas especificas.
- Evitar imagens pesadas.
- Carregar recursos sob demanda quando fizer sentido.
- Nao repetir chamadas ao Supabase sem necessidade.

## Dados

- Preferir campos estruturados para municipio, sistema, ativo, causa, estagio, previsao e bairros.
- Texto livre deve ser complementar.
- Toda alteracao operacional importante deve ter registro de data, usuario e historico.
- Estados devem ser enums ou listas controladas sempre que possivel.

## Seguranca

- Nunca salvar chaves secretas no codigo.
- Nunca chamar APIs sensiveis diretamente do frontend.
- Usar Supabase Auth e RLS.
- Manter permissoes por perfil e vinculo de municipio.
