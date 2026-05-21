# Variáveis Da Tela Solicitar Comunicado

Este arquivo lista as variáveis que alimentam o formulário, a ocorrência e o motor de texto.

## Princípio

As variáveis devem evitar texto livre sempre que houver opção estruturada. Texto livre fica para área afetada localizada, observação interna e nota de esclarecimento.

## Variáveis De Contexto

### municipio

Município principal do comunicado.

Uso:

- título da ocorrência;
- texto público;
- filtro de Campo/Gerente/Gestão;
- cálculo de regional.

### regionalId

Regional do município.

Uso:

- agrupamento da Gestão;
- filtro ao clicar na regional.

### tipo_ocorrencia

Valores:

- `emergencial`;
- `programada`;
- `programada_recorrente` futuro.

### tipo_principal

Valores sugeridos:

- `poco`;
- `eta`;
- `rompimento_vazamento`;
- `falta_energia`;
- `furto_vandalismo`;
- `reservatorio`;
- `obra_interligacao`;
- `outra`.

## Variáveis De Causa

### causa_publica

Texto público resumido que explica a causa sem excesso técnico.

Exemplos:

- `manutenção corretiva no sistema de bombeamento`;
- `rompimento em adutora`;
- `vazamento em rede de distribuição`;
- `interrupção no fornecimento de energia elétrica pela concessionária`;
- `furto e vandalismo em equipamentos`;
- `manutenção operacional na estação de tratamento`.

### componente_afetado

Quando aplicável:

- `P-02`;
- `ETA Sede`;
- `adutora principal`;
- `rede principal`;
- `ramal predial`;
- `registro/válvula`;
- `quadro de comando`;
- `cabos/equipamentos`.

### sistema_parou

Usado quando a causa não é o próprio ativo, como em rompimento/vazamento.

Valores:

- `poco`;
- `eta`;
- `nao_aplicavel`.

## Matriz Por Tipo

### Poço

Causas:

- falha no CMB;
- falha elétrica interna;
- nível baixo;
- manutenção corretiva;
- ainda não identificado.

Campos condicionais:

- número(s) do poço;
- situação de diagnóstico ou reparo;
- previsão quando houver reparo.

### ETA

Causas:

- captação;
- falha no CMB;
- filtros;
- dosador/produto químico;
- sistema elétrico;
- manutenção operacional;
- ainda não identificado.

Campos condicionais:

- nome/identificação da ETA quando necessário;
- situação de diagnóstico ou reparo;
- previsão.

### Rompimento/Vazamento

Causas:

- adutora;
- rede de distribuição;
- ramal/ligação;
- registro/válvula;
- precisa ser localizado.

Campos condicionais:

- sistema que parou, exceto ramal/ligação;
- poço(s), se sistema que parou for poço;
- ETA, se sistema que parou for ETA;
- área localizada obrigatória para ramal/ligação.

### Falta De Energia

Causas:

- concessionária;
- falha elétrica interna.

Campos condicionais:

- para concessionária, previsão pode ser pulada;
- para falha interna, permitir diagnóstico e reparo.

### Furto/Vandalismo

Causas:

- cabos;
- bomba/equipamento;
- quadro de comando;
- outro item.

Campos condicionais:

- reposição de material/equipamento;
- previsão quando houver prazo de reposição;
- texto público deve usar `furto e vandalismo`, não alternar sem necessidade.

## Variáveis De Situação

Valores recomendados:

- `deslocamento_diagnostico`;
- `local_diagnostico`;
- `deslocamento_reparo`;
- `local_reparo`;
- `deslocamento_reparo_eletrico`;
- `local_reparo_eletrico`;
- `aguardando_concessionaria`;
- `aguardando_peca`;
- `reposicao_material`;
- `aguardando_reposicao_furto`.

Regras:

- diagnóstico geralmente não pede previsão;
- reparo pode pedir previsão;
- concessionária não pede previsão interna;
- peça/equipamento pode não ter previsão;
- furto/vandalismo pode ter previsão se houver prazo de reposição.

## Variáveis De Previsão

### modo_previsao

Valores:

- `com_previsao`;
- `sem_previsao`.

### data_previsao

Campo interno com ano calculado.

Na interface, mostrar apenas:

- dia;
- mês.

### horario_previsao

Lista controlada:

- de `06:00` até `22:00`;
- intervalo de 30 minutos.

### motivo_sem_previsao

Usar apenas quando a situação não explicar sozinha.

Valores:

- diagnóstico em andamento;
- aguardando concessionária;
- aguardando peça/equipamento;
- aguardando terceiro;
- condição climática;
- reposição de material/equipamento;
- outro motivo estruturado.

Evitar duplicidade: se a situação já é `aguardando_concessionaria`, não perguntar novamente o motivo.

## Variáveis De Área

### tipo_area_afetada

Valores:

- `bairros`;
- `toda_cidade`;
- `mais_de_uma_cidade`.

### area_texto

Texto digitado para bairros, povoados, ruas ou trecho afetado.

### municipios_afetados

Usado quando `tipo_area_afetada = mais_de_uma_cidade`.

### regra_ramal

Para ramal/ligação:

- `tipo_area_afetada` deve ser somente área textual;
- não permitir `toda_cidade`;
- não permitir `mais_de_uma_cidade`.

## Variáveis De Comunicação

### comunicacaoStatus

Valores:

- `pendente`;
- `publicado`;
- `pedido_alteracao`.

### textoComunicado

Prévia gerada pelo motor e revisada pela Comunicação.

### observacaoInterna

Texto que Campo/Gerente manda para Comunicação, mas não é texto público.

### comunicacaoPublicadoEm

Data/hora em que Comunicação marcou como publicado.

## Variáveis De Pendência

### tipo

Valores:

- `previsao`;
- `atualizacao`;
- `prazo`;
- `nota_esclarecimento`.

### origem

Valores:

- `gerente`;
- `gestao`;
- `comunicacao`.

### destino

Valores:

- `campo`;
- `gerente`.

### mensagem

Texto objetivo da cobrança.

## Variáveis De Nota De Esclarecimento

### texto

Texto escrito pelo Gerente para Comunicação revisar.

### status

Mesmo status de Comunicação:

- `pendente`;
- `publicado`;
- `pedido_alteracao`.

### criadaEm / publicadaEm

Controle de data/hora para fila ASCOM e relatórios.

## Campos Obrigatórios Condicionais

- Município: sempre obrigatório.
- Natureza: sempre obrigatória.
- Tipo: sempre obrigatório.
- Causa: sempre obrigatória.
- Poço(s): obrigatório quando o caminho exigir identificação de poço.
- ETA: obrigatória quando o caminho exigir identificação de ETA.
- Situação: obrigatória para emergencial, pulada para programada.
- Previsão: obrigatória quando a situação permitir ou exigir previsão.
- Área: obrigatória, exceto `Toda a cidade`.
- Municípios afetados: obrigatório em `Mais de uma cidade`.
- Observação interna: opcional.

## Saída Para O Motor De Texto

O motor deve receber um objeto já estruturado com:

- município;
- regional;
- natureza;
- tipo;
- causa pública;
- componente afetado;
- sistema que parou;
- situação;
- previsão;
- área afetada;
- observação interna;
- data/hora calculada.
