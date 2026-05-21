# Dados E Supabase

Este arquivo define o modelo futuro de dados. A etapa atual continua local/mockada até o fluxo estar validado.

## Princípios

- A ocorrência é a entidade central.
- Município, regional, bairro e ativo são contexto.
- Comunicação e pendências ficam vinculadas à ocorrência.
- Não criar `status_sistema` como centro do produto.
- RLS deve limitar o que cada perfil pode ler e alterar.
- Chaves secretas nunca ficam no frontend.

## Tabelas Recomendadas

### regionais

- `id`
- `nome`
- `created_at`
- `updated_at`

Uso:

- tela Gestão;
- agrupamento de municípios;
- filtro para Diretor/Gestão.

### municipios

- `id`
- `regional_id`
- `nome`
- `codigo_ibge`
- `created_at`
- `updated_at`

Uso:

- Campo;
- Gerente;
- filtros;
- texto público.

### bairros

- `id`
- `municipio_id`
- `nome`
- `nome_normalizado`
- `status_revisao`
- `created_at`
- `updated_at`

### bairro_aliases

- `id`
- `bairro_id`
- `alias`
- `alias_normalizado`
- `created_at`

Uso:

- corrigir variações como abreviações e erros comuns.

### perfis_usuarios

- `id`
- `user_id`
- `nome`
- `perfil`
- `ativo`
- `created_at`
- `updated_at`

Enum `perfil`:

- `campo`;
- `gerente`;
- `comunicacao`;
- `gestao`;
- `admin`.

### vinculos_usuario_municipio

- `id`
- `user_id`
- `municipio_id`
- `created_at`

Uso:

- Campo e Gerente.

### vinculos_usuario_regional

- `id`
- `user_id`
- `regional_id`
- `created_at`

Uso:

- Gestão/Diretor regionalizado, se necessário.

### ocorrencias

- `id`
- `municipio_id`
- `regional_id`
- `tipo_ocorrencia`
- `titulo`
- `contexto`
- `causa_publica`
- `situacao`
- `previsao_texto`
- `previsao_data`
- `previsao_horario`
- `area_texto`
- `tipo_area_afetada`
- `status`
- `aberta_em`
- `fechada_em`
- `created_by`
- `created_at`
- `updated_at`

Enum `status`:

- `aberta`;
- `sem_previsao`;
- `fora_do_prazo`;
- `fechada`.

### ocorrencia_bairros

- `id`
- `ocorrencia_id`
- `bairro_id`
- `created_at`

Uso:

- relatórios e futuro mapa público.

### comunicacao_itens

- `id`
- `ocorrencia_id`
- `tipo_item`
- `status`
- `texto`
- `observacao_interna`
- `publicado_em`
- `created_by`
- `created_at`
- `updated_at`

Enum `tipo_item`:

- `comunicado`;
- `nota_esclarecimento`.

Enum `status`:

- `pendente`;
- `publicado`;
- `pedido_alteracao`.

Uso:

- fila ASCOM;
- comunicados e notas no mesmo fluxo.

### pendencias_operacionais

- `id`
- `ocorrencia_id`
- `tipo`
- `origem`
- `destino`
- `status`
- `mensagem`
- `created_by`
- `resolved_by`
- `created_at`
- `resolved_at`

Enum `tipo`:

- `previsao`;
- `atualizacao`;
- `prazo`;
- `nota_esclarecimento`.

Enum `origem`:

- `gerente`;
- `gestao`;
- `comunicacao`.

Enum `destino`:

- `campo`;
- `gerente`.

Enum `status`:

- `aberta`;
- `resolvida`.

### atualizacoes_ocorrencia

- `id`
- `ocorrencia_id`
- `tipo`
- `texto`
- `dados_anteriores`
- `dados_novos`
- `created_by`
- `created_at`

Uso:

- auditoria;
- histórico;
- relatórios.

### solicitacoes_comunicado

Pode ser tabela separada no futuro, mas nesta fase `comunicacao_itens` já cobre a fila ASCOM.

Criar tabela separada apenas se houver necessidade de versionar múltiplas solicitações antes da publicação.

## Views Recomendadas

### vw_municipio_resumo

Campos:

- município;
- regional;
- abertas;
- fechadas;
- sem_previsao;
- fora_do_prazo;
- aguardando_ascom.

### vw_regional_resumo

Campos:

- regional;
- quantidade de municípios;
- abertas;
- sem_previsao;
- fora_do_prazo;
- aguardando_ascom.

### vw_fila_comunicacao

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
3. `publicado`;
4. mais recentes primeiro dentro de cada grupo.

## RLS

### Campo

Pode:

- ler ocorrências dos municípios vinculados;
- criar ocorrência nos municípios vinculados;
- atualizar dados operacionais das ocorrências vinculadas;
- responder pendências destinadas ao Campo;
- ver status de Comunicação.

Não deve:

- publicar item da Comunicação;
- editar ocorrência de município sem vínculo;
- alterar cobrança da Gestão para Gerente.

### Gerente

Pode:

- ler municípios vinculados;
- ler ocorrências dos municípios vinculados;
- criar comunicado/ocorrência no município vinculado;
- criar pendência para Campo;
- criar nota de esclarecimento;
- responder pendência destinada ao Gerente.

Não deve:

- publicar item ASCOM;
- alterar dados de regional não vinculada, salvo perfil admin.

### Comunicação

Pode:

- ler fila ASCOM;
- alterar status de `comunicacao_itens`;
- pedir alteração;
- publicar;
- criar pendência de ajuste para Campo/Gerente quando necessário.

Não deve:

- alterar dados operacionais da ocorrência fora do campo de comunicação.

### Gestão

Pode:

- ler indicadores agregados;
- ler ocorrências para acompanhamento;
- criar pendência para Gerente;
- ver regionais sob seu acesso.

Não deve:

- editar texto final da Comunicação;
- alterar dados de Campo diretamente.

### Admin

Pode gerir cadastros, vínculos e configurações.

## Fuzzy Matching Para Bairros

No PostgreSQL/Supabase, usar quando possível:

- `unaccent`;
- `pg_trgm`;
- índice em `nome_normalizado`;
- revisão manual para nomes suspeitos.

Fluxo:

1. Campo digita área/bairro.
2. Sistema normaliza.
3. Se encontrar bairro parecido, sugere.
4. Se for novo, cadastra como pendente de revisão.
5. Admin revisa depois.

## Chaves E Segredos

- `SUPABASE_URL` e chave anônima podem ficar no frontend se RLS estiver correta.
- `SERVICE_ROLE_KEY` nunca fica no frontend.
- APIs privadas, IA e integrações ficam em backend seguro ou Edge Functions.

## Migração Recomendada

Ordem futura:

1. Criar tabelas cadastrais: regionais, municípios, bairros, perfis e vínculos.
2. Criar ocorrências.
3. Criar comunicação e pendências.
4. Criar views de resumo.
5. Ativar RLS.
6. Migrar mock local para Supabase.
7. Só depois criar relatórios avançados e mapa público.
