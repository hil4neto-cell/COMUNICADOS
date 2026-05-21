# Plano De Rotas E Histórico

Este plano define como o app deve tratar navegação, URL e botão voltar do navegador.

## Decisão

Usar rotas por hash.

Exemplos:

- `#/campo?cidade=Pinheiro`
- `#/gerente`
- `#/comunicacao`
- `#/gestao`
- `#/gestao?regional=baixada`
- `#/admin`
- `#/solicitar?cidade=Pinheiro`

## Por Que Hash

- Funciona no Vite local.
- Funciona acessando pelo IP no celular.
- Não depende de configuração de servidor para redirecionar todas as rotas para `index.html`.
- Permite usar o botão voltar/avançar do navegador.

## Regras

- Clique na barra inferior cria nova entrada no histórico.
- Abrir município cria rota de Campo com cidade.
- Abrir regional cria rota de Gestão com regional.
- Solicitar Comunicado cria rota própria.
- Voltar do navegador deve restaurar a tela anterior.
- Perfil sem permissão para uma rota deve cair na tela padrão do perfil.

## Tela Padrão Por Perfil

- Campo: `#/campo?cidade=Pinheiro`
- Gerente: `#/gerente`
- ASCOM: `#/comunicacao`
- Gestão: `#/gestao`
- Admin: `#/admin`

## O Que Ainda Não É Rota

Itens abertos dentro de listas, como ocorrência expandida ou item expandido da ASCOM, ainda são estado interno da tela.

Só devem virar rota se for necessário compartilhar link direto para uma ocorrência ou item da Comunicação.

## Próxima Evolução

Quando houver dados reais no Supabase, as rotas podem receber IDs:

- `#/ocorrencia/123`
- `#/comunicacao/item/456`
- `#/admin/usuarios/5`

Nesta fase, manter rotas simples para não endurecer o mock antes da modelagem real.
