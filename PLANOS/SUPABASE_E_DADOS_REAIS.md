# Plano Supabase E Dados Reais

Este plano organiza tudo que precisa entrar no Supabase e como sair do mock local para dados reais de teste sem quebrar o fluxo já validado.

## Objetivo

Migrar o app de dados mockados para uma base real no Supabase, mantendo o fluxo leve para Campo, Gerente, Comunicação e Gestão.

A migração deve acontecer em etapas:

1. Cadastrar estrutura básica.
2. Migrar ocorrências e comunicação.
3. Ligar o app ao Supabase em modo teste.
4. Validar com usuários reais.
5. Só depois endurecer regras, relatórios e permissões finais.

## Princípio

Não começar pelo banco completo demais.

Primeiro banco precisa sustentar o fluxo atual:

- Campo cria ocorrência.
- Comunicação recebe item pendente.
- Comunicação publica ou pede alteração.
- Gerente cobra Campo.
- Gestão cobra Gerente.
- Gerente envia nota de esclarecimento.
- Gestão vê regionais.

Depois entram relatórios, histórico mais detalhado e automações.

## Decisão De Segurança

O backend real deve ser Supabase direto.

Não colocar no painel Admin opção de trocar fonte de dados, ver caminho de arquivo, configurar RLS, configurar ambiente ou mexer em chave. Isso não é operação do usuário e pode gerar exposição indevida.

Regras:

- Supabase Auth para login real.
- RLS obrigatória antes de teste com dados reais.
- Chave anon pública apenas com RLS correta.
- Chave de serviço somente em ambiente seguro ou Edge Function.
- Admin gerencia cadastros e vínculos; infraestrutura fica fora da interface.

## Etapa 1 - Cadastros Básicos

Criar no Supabase:

- regionais;
- municípios;
- usuários/perfis;
- vínculos usuário-município;
- vínculos usuário-regional, se necessário;
- bairros, inicialmente opcional;
- sugestões de duplicidade de bairros, futuramente.

### Tabelas mínimas

- `regionais`
- `municipios`
- `perfis_usuarios`
- `vinculos_usuario_municipio`
- `vinculos_usuario_regional`

### Regra Para Bairros

Bairro não deve bloquear fluxo.

- Campo pode informar área livre.
- Comunicação revisa bairro, rua, localidade e área afetada ao publicar.
- Admin vê somente possíveis duplicidades identificadas pelo sistema.
- Duplicidade de bairro é saneamento cadastral, não pendência operacional.

### Dados iniciais de teste

Começar com os municípios do mock:

- Pinheiro;
- Vitória do Mearim;
- Itapecuru Mirim;
- Brejo.

Começar com as regionais do mock:

- Regional Baixada;
- Regional Munim e Lençóis.

## Etapa 2 - Ocorrências

Criar tabela `ocorrencias`.

Campos necessários:

- `id`;
- `municipio_id`;
- `regional_id`;
- `titulo`;
- `contexto`;
- `causa_publica`;
- `situacao`;
- `previsao_texto`;
- `previsao_data`;
- `previsao_horario`;
- `area_texto`;
- `tipo_area_afetada`;
- `status`;
- `aberta_em`;
- `fechada_em`;
- `created_by`;
- `created_at`;
- `updated_at`.

Status aceitos:

- `aberta`;
- `sem_previsao`;
- `fora_do_prazo`;
- `fechada`.

## Etapa 3 - Comunicação / ASCOM

Criar tabela `comunicacao_itens`.

Ela deve guardar tanto comunicado quanto nota de esclarecimento.

Campos necessários:

- `id`;
- `ocorrencia_id`;
- `tipo_item`;
- `status`;
- `texto`;
- `observacao_interna`;
- `publicado_em`;
- `created_by`;
- `created_at`;
- `updated_at`.

Tipos:

- `comunicado`;
- `nota_esclarecimento`.

Status:

- `pendente`;
- `publicado`;
- `pedido_alteracao`.

Regra importante:

- `Aguardando ASCOM` deve contar `pendente` e `pedido_alteracao`.

## Etapa 4 - Pendências Operacionais

Criar tabela `pendencias_operacionais`.

Campos necessários:

- `id`;
- `ocorrencia_id`;
- `tipo`;
- `origem`;
- `destino`;
- `status`;
- `mensagem`;
- `created_by`;
- `resolved_by`;
- `created_at`;
- `resolved_at`.

Tipos:

- `previsao`;
- `atualizacao`;
- `prazo`;
- `nota_esclarecimento`.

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

## Etapa 5 - Histórico

Criar tabela `atualizacoes_ocorrencia`.

Ela será útil para auditoria e relatórios.

Campos:

- `id`;
- `ocorrencia_id`;
- `tipo`;
- `texto`;
- `dados_anteriores`;
- `dados_novos`;
- `created_by`;
- `created_at`.

Exemplos de tipo:

- `criacao`;
- `alteracao_previsao`;
- `atualizacao_situacao`;
- `pedido_alteracao_ascom`;
- `publicacao`;
- `fechamento`;
- `cobranca`;
- `nota_esclarecimento`.

## Etapa 6 - Views De Resumo

Criar views para evitar cálculo pesado no frontend.

### `vw_municipio_resumo`

Campos:

- município;
- regional;
- abertas;
- fechadas;
- sem_previsao;
- fora_do_prazo;
- aguardando_ascom.

### `vw_regional_resumo`

Campos:

- regional;
- quantidade de municípios;
- abertas;
- sem_previsao;
- fora_do_prazo;
- aguardando_ascom.

### `vw_fila_comunicacao`

Campos:

- item;
- ocorrência;
- município;
- regional;
- tipo_item;
- status;
- previsão;
- área;
- texto;
- observação interna;
- criado_em.

Ordenação:

1. `pendente`;
2. `pedido_alteracao`;
3. `publicado`.

## Etapa 7 - RLS E Permissões

Não liberar Supabase sem RLS.

### Campo

Pode:

- ver municípios vinculados;
- criar ocorrência em município vinculado;
- responder pendência destinada ao Campo;
- reenviar item para ASCOM;
- fechar ocorrência do seu município.

Não pode:

- publicar comunicado;
- editar município sem vínculo;
- cobrar Gerente.

### Gerente

Pode:

- ver municípios vinculados;
- criar ocorrência nos municípios vinculados;
- cobrar Campo;
- responder cobrança da Gestão;
- criar nota de esclarecimento.

Não pode:

- publicar item ASCOM;
- editar município fora do vínculo.

### Comunicação

Pode:

- ver fila ASCOM;
- publicar comunicado ou nota;
- pedir alteração;
- criar pendência de ajuste.

Não pode:

- alterar dados operacionais sem gerar histórico.

### Gestão

Pode:

- ver regionais;
- ver municípios e ocorrências agregadas;
- cobrar Gerente.

Não pode:

- publicar ASCOM;
- editar diretamente dados de Campo.

### Admin

Pode:

- gerir cadastros;
- ajustar vínculos;
- corrigir dados de teste;
- tratar duplicidades sugeridas de bairros, sem bloquear publicação.

## Etapa 8 - Sair Do Mock

### Passo 1

Criar uma camada de dados no frontend.

Hoje o app usa:

- `src/data/mockData.ts`;
- estado local em `src/App.tsx`.

Criar uma pasta futura:

- `src/services/occurrencesService.ts`;
- `src/services/communicationService.ts`;
- `src/services/pendingService.ts`;
- `src/services/summariesService.ts`.

Cada serviço deve ser desenhado para Supabase como destino real.

O mock pode continuar existindo temporariamente só para desenvolvimento local, mas não deve aparecer como escolha no Admin nem virar modo de operação do usuário.

### Passo 2

Criar cliente Supabase e consultas reais.

Variáveis devem ficar em `.env.local` durante desenvolvimento e no ambiente de deploy em produção. Não exibir esses valores na tela.

### Passo 3

Migrar leitura primeiro.

Ordem:

1. Ler regionais do Supabase.
2. Ler municípios do Supabase.
3. Ler ocorrências do Supabase.
4. Ler fila ASCOM do Supabase.
5. Ler pendências do Supabase.

### Passo 4

Migrar escrita depois.

Ordem:

1. Criar ocorrência.
2. Publicar comunicado.
3. Pedir alteração.
4. Reenviar para ASCOM.
5. Criar cobrança.
6. Resolver cobrança.
7. Criar nota de esclarecimento.
8. Fechar ocorrência.

## Etapa 9 - Dados Reais Para Teste

Começar com teste controlado, não abrir para todo mundo.

### Grupo inicial

- 1 município piloto;
- 1 usuário Campo;
- 1 Gerente;
- 1 usuário Comunicação;
- 1 usuário Gestão/Admin acompanhando.

### Dados mínimos reais

Para cada município piloto:

- nome correto;
- regional correta;
- bairros principais, se possível;
- usuários vinculados;
- uma ocorrência emergencial de teste;
- uma ocorrência programada de teste;
- uma ocorrência sem previsão;
- uma ocorrência fora do prazo.

## Etapa 10 - Testes Com Dados Reais

Executar estes fluxos:

1. Campo cria comunicado emergencial.
2. Campo cria comunicado programado.
3. Comunicação publica.
4. Comunicação pede alteração.
5. Campo corrige e reenvia.
6. Gerente cobra previsão do Campo.
7. Campo responde cobrança.
8. Gestão cobra Gerente.
9. Gerente envia nota de esclarecimento.
10. Comunicação publica nota.
11. Campo fecha ocorrência.
12. Gestão confere resumo por regional.

Usar a pasta `TESTES` para marcar resultado.

## Etapa 11 - O Que Ainda Precisa Ser Implementado Antes Da Migração Completa

Antes de dizer que o app saiu do mock de verdade, faltam:

- fluxo real de `Atualizar ocorrência`;
- fluxo real de `Informar previsão`;
- fluxo real de `Alterar previsão`;
- mensagem específica no `Pedido de alteração`;
- tela para corrigir dados antes de `Reenviar ASCOM`;
- editor final da Comunicação;
- cálculo automático de `fora_do_prazo`;
- autenticação real;
- RLS testada;
- logs de histórico;
- tratamento de erro e carregamento;
- confirmação antes de fechar ocorrência.

## Etapa 12 - Critério Para Considerar Pronto Para Teste Real

Só considerar pronto quando:

- build estiver passando;
- login estiver funcionando;
- cada perfil enxergar apenas o que deve;
- Campo conseguir criar e acompanhar ocorrência;
- Comunicação conseguir publicar e pedir alteração;
- Gerente conseguir cobrar e criar nota;
- Gestão conseguir abrir regionais e cobrar Gerente;
- dados persistirem após recarregar;
- `Aguardando ASCOM` estiver correto;
- RLS impedir acesso indevido;
- o fluxo completo da pasta `TESTES` passar.

## Ordem Recomendada De Execução

1. Criar schema inicial no Supabase.
2. Cadastrar regionais e municípios.
3. Criar usuários e vínculos.
4. Criar serviços de leitura no frontend.
5. Trocar resumos para Supabase.
6. Trocar lista de ocorrências para Supabase.
7. Trocar fila ASCOM para Supabase.
8. Trocar criação de ocorrência.
9. Trocar publicação/pedido de alteração.
10. Trocar pendências/cobranças.
11. Trocar nota de esclarecimento.
12. Validar com um município piloto.
13. Expandir para mais municípios.

## Riscos

- Criar banco completo demais antes de estabilizar o fluxo.
- Liberar sem RLS.
- Misturar mock e Supabase sem camada de serviço.
- Permitir que Comunicação altere dado operacional sem histórico.
- Fazer Campo escolher opções demais.
- Não registrar histórico de previsão alterada.
- Testar com usuários reais antes de ter como corrigir dados.

## Decisão Atual

A próxima etapa mais segura é preparar a camada de serviços Supabase-first no frontend, manter o mock apenas como apoio temporário de desenvolvimento e remover da interface qualquer configuração técnica de backend.
