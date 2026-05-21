# Plano Da Tela Admin

Este plano define o que a tela de Admin deve ter para sustentar o app quando sair do mock e passar a usar Supabase/dados reais.

## Objetivo

Admin é a área de configuração do sistema.

Não deve ser mais um painel operacional. O Admin configura a base para que Campo, Gerente, Comunicação e Gestão funcionem corretamente.

## Princípio

Admin deve responder:

- quem pode acessar;
- qual perfil cada pessoa tem;
- quais municípios cada pessoa enxerga;
- quais regionais agrupam quais municípios;
- quais duplicidades de bairros/áreas precisam ser saneadas;
- quais causas e opções aparecem no formulário;
- quais textos/templates a Comunicação usa;
- quais logs precisam ser auditados.

Configuração técnica, fonte de dados, chaves, RLS e ambiente não devem ficar expostos no Admin. Isso fica no Supabase, em variáveis seguras e em documentação técnica controlada.

## Navegação Recomendada

Tela Admin deve ter abas compactas:

1. Usuários.
2. Vínculos.
3. Regionais e municípios.
4. Bairros e áreas.
5. Formulário.
6. Comunicação.
7. Auditoria.

No mobile, essas abas podem virar um seletor compacto no topo.

## 1. Usuários

### Deve Ter

- lista de usuários;
- busca por nome/e-mail;
- filtro por perfil;
- filtro por status ativo/inativo;
- criar usuário;
- editar nome;
- editar e-mail;
- definir perfil;
- ativar/inativar usuário;
- resetar acesso, quando houver autenticação real.

### Perfis

- Campo;
- Gerente;
- Comunicação;
- Gestão;
- Admin.

### Regras

- Um usuário pode ter mais de um vínculo, mas deve ter um perfil principal.
- Admin não deve editar senha diretamente quando Supabase Auth estiver ativo.
- Inativar usuário deve bloquear acesso sem apagar histórico.

## 2. Vínculos

### Objetivo

Definir o que cada usuário vê.

### Vínculos Necessários

Campo:

- município;
- opcionalmente sistema/localidade no futuro.

Gerente:

- um ou mais municípios;
- opcionalmente uma regional.

Gestão:

- todas as regionais ou regionais específicas.

Comunicação:

- acesso à fila ASCOM;
- normalmente sem restrição por município.

### Tela

Para cada usuário:

- mostrar perfil;
- mostrar municípios vinculados;
- mostrar regionais vinculadas;
- botão para adicionar/remover vínculo;
- aviso quando usuário não tem vínculo suficiente.

## 3. Regionais E Municípios

### Regionais

Admin deve poder:

- criar regional;
- editar nome;
- ativar/inativar;
- ver quantos municípios estão nela.

### Municípios

Admin deve poder:

- criar município;
- editar nome;
- definir regional;
- informar código IBGE, se necessário;
- ativar/inativar;
- ver usuários vinculados.

### Regras

- Município precisa pertencer a uma regional.
- Município inativo não deve aparecer para Campo/Gerente em novos registros.
- Ocorrências antigas permanecem no histórico.

## 4. Bairros E Áreas

### Objetivo

Melhorar padronização de área afetada sem pesar o Campo e sem travar publicação.

A revisão de bairro, rua, localidade e área afetada acontece na Comunicação no momento de revisar/publicar o comunicado. O Admin não aprova bairro para liberar fluxo.

### Deve Ter

- apenas duplicidades identificadas pelo sistema;
- município afetado;
- nome base sugerido;
- variações encontradas;
- quantidade de ocorrências associadas;
- unir bairro duplicado.
- manter separados quando não forem duplicados.

### Regra

- Bairro duplicado é saneamento cadastral, não pendência operacional.
- Não deve existir status `Aprovado` ou `Pendente` para bairro no Admin.
- Nenhum comunicado deve deixar de ser criado, revisado ou publicado por causa dessa tela.
- Campo pode digitar área livre.
- Comunicação revisa a área afetada junto com o texto antes de publicar.

No futuro, o sistema pode sugerir padronização automaticamente, mas a decisão editorial continua na ASCOM no ato da publicação.

## 5. Formulário Solicitar Comunicado

### Objetivo

Configurar as opções que aparecem no fluxo do Campo.

### Deve Ter

- tipos de ocorrência;
- causas por tipo;
- situações permitidas por causa;
- regras que pulam previsão;
- regras de área localizada;
- horários permitidos;
- textos públicos por causa;
- termos internos e termos públicos.

### Exemplo

Tipo: Rompimento/vazamento.

Causas:

- adutora;
- rede de distribuição;
- ramal/ligação;
- registro/válvula;
- precisa ser localizado.

Regra:

- ramal exige área localizada;
- adutora/rede podem perguntar qual sistema parou.

### Cuidado

Essa tela deve ser avançada. Não deve virar rotina diária do Campo.

## 6. Comunicação

### Objetivo

Configurar o que a ASCOM usa para revisar e publicar.

### Deve Ter

- templates de comunicado;
- templates de nota de esclarecimento;
- textos de normalização;
- assinatura institucional;
- regras de linguagem;
- canais de publicação, no futuro;
- tipos de item da fila.

### Status Permitidos

- Pendente;
- Publicado;
- Pedido de alteração.

Admin não deve criar novos status sem revisar o fluxo inteiro.

## 7. Auditoria

### Objetivo

Permitir rastrear quem fez o quê.

### Deve Mostrar

- criação de ocorrência;
- alteração de previsão;
- alteração de situação;
- pedido de alteração da Comunicação;
- publicação;
- cobrança;
- nota de esclarecimento;
- fechamento;
- alteração de usuário/vínculo;
- alteração de cadastro.

### Filtros

- usuário;
- município;
- regional;
- ocorrência;
- tipo de ação;
- período.

## Tela Inicial Do Admin

Admin não precisa abrir direto em gráficos.

Sugestão de tela inicial:

- cards pequenos com problemas de configuração:
  - usuários sem vínculo;
  - municípios sem regional;
  - possíveis bairros duplicados;
  - causas sem template;
  - pendências de cadastro;
- atalhos:
  - novo usuário;
  - vincular usuário;
  - novo município;
  - tratar duplicidades;
  - revisar templates.

## O Que Não Deve Entrar No Admin

Evitar:

- acompanhar ocorrência em tempo real como tela principal;
- publicar comunicado no lugar da Comunicação;
- cobrar Campo ou Gerente no lugar da Gestão;
- mostrar fila operacional como foco;
- misturar relatórios de diretoria com cadastro.
- mostrar `mock`, caminho de arquivo, fonte de dados, status de RLS, chaves ou ambiente técnico.
- permitir troca de backend pela interface.
- aprovar bairro como condição para publicação.

Admin pode acessar dados para correção e auditoria, mas a rotina operacional deve continuar nos painéis próprios.

## Decisão Técnica

O app deve usar Supabase como backend direto quando sair do mock. O painel Admin não escolhe backend, não exibe segredo e não mostra detalhes de infraestrutura.

Regras:

- autenticação pelo Supabase Auth;
- dados protegidos por RLS;
- chave de serviço somente em ambiente seguro ou Edge Function;
- chave anon pública somente com RLS correta;
- manutenção de schema, políticas e variáveis fora da interface do usuário.

## Permissões Dentro Do Admin

Futuro: talvez nem todo Admin possa fazer tudo.

Níveis possíveis:

### Admin Geral

- tudo.

### Admin Cadastro

- usuários;
- vínculos;
- regionais;
- municípios;
- bairros.

### Admin Comunicação

- templates;
- regras de texto;
- categorias de comunicado.

### Admin Auditoria

- leitura de logs;
- exportação;
- sem edição operacional.

## Dados Supabase Necessários

Admin depende principalmente destas tabelas:

- `perfis_usuarios`;
- `vinculos_usuario_municipio`;
- `vinculos_usuario_regional`;
- `regionais`;
- `municipios`;
- `bairros`;
- `bairro_aliases`;
- `bairro_duplicidades_sugeridas`;
- `ocorrencias`;
- `comunicacao_itens`;
- `pendencias_operacionais`;
- `atualizacoes_ocorrencia`;
- tabelas futuras de `templates_comunicacao`;
- tabelas futuras de `taxonomia_formulario`.

## Componentes Recomendados

- lista compacta;
- filtros no topo;
- modal ou painel lateral para editar;
- chips para vínculos;
- status claro ativo/inativo;
- confirmação para ações sensíveis;
- tabela simples no desktop;
- lista em cards compactos no mobile.

## MVP Do Admin

Para a primeira versão real, implementar apenas:

1. Usuários.
2. Perfis.
3. Vínculos usuário-município.
4. Regionais.
5. Municípios.
6. Duplicidades de bairros.
7. Auditoria somente leitura.

Deixar para depois:

- editor avançado de taxonomia;
- templates editáveis pela interface;
- importação em massa;
- permissões internas de Admin;
- exportações;
- backup visual.

## Fluxo MVP

1. Admin cria regional.
2. Admin cria município e vincula à regional.
3. Admin cria usuário ou confirma usuário vindo do Supabase Auth.
4. Admin define perfil.
5. Admin vincula usuário aos municípios/regionais.
6. Usuário entra e vê apenas o que deve.
7. Admin acompanha auditoria básica.

## Critério Para Considerar Pronto

Admin estará pronto para teste real quando:

- criar/editar/inativar usuário;
- definir perfil;
- vincular usuário a município;
- vincular Gestão a regional;
- criar/editar município;
- criar/editar regional;
- tratar possível bairro duplicado sem bloquear fluxo;
- impedir exclusão que quebre histórico;
- registrar log das mudanças;
- respeitar RLS no Supabase.

## Riscos

- Admin virar tela operacional e duplicar Gestão.
- Deixar perfil sem vínculo e usuário não ver nada.
- Permitir exclusão de município com ocorrência histórica.
- Criar status novos que quebrem Comunicação.
- Deixar Campo dependente de cadastro perfeito para abrir ocorrência.
- Fazer uma tela grande demais antes do Supabase estar estável.

## Decisão Recomendada

Começar Admin como central de usuários, vínculos, regionais e municípios.

Só depois colocar bairros, templates e taxonomia editável.
