# Motor De Texto E Taxonomia

Este arquivo define como transformar os dados da ocorrência em texto público.

## Princípio

Começar com motor por regras e templates.

IA pode ajudar futuramente na redação, mas não deve substituir a revisão da Comunicação.

## Objetivo Do Texto

O texto público deve:

- informar a população com clareza;
- manter tom institucional;
- evitar detalhes internos;
- deixar claro motivo, área afetada e previsão;
- funcionar para emergencial, programada, atualização, prorrogação, normalização e nota.

## Abertura Institucional

Usar como base:

```text
A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa...
```

Evitar:

- `foi registrada uma ocorrência`;
- `o sistema detectou`;
- `o gerente informou`;
- linguagem técnica que o público não entende.

## Estrutura Recomendada

1. Abertura institucional.
2. Tipo de impacto.
3. Município ou municípios atendidos.
4. Causa pública.
5. Situação das equipes, quando útil.
6. Previsão ou condição de retorno.
7. Área afetada.

## Tipos De Impacto

### Parada Emergencial

Usar quando a interrupção afeta sistema, poço, ETA, captação ou abastecimento amplo.

Exemplo:

```text
A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa a parada emergencial do Sistema de Abastecimento de Água de Pinheiro...
```

### Interrupção Localizada

Usar para ramal/ligação ou ocorrência localizada.

Exemplo:

```text
A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa a interrupção localizada no abastecimento em Pinheiro...
```

### Programada

Usar para manutenção, interligação, limpeza ou obra planejada.

Exemplo:

```text
A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa que realizará intervenção operacional programada no Sistema de Abastecimento de Água de Pinheiro...
```

## Taxonomia De Causas

### Poço

- falha no conjunto motobomba;
- manutenção corretiva no sistema de bombeamento;
- falha elétrica interna;
- nível baixo;
- diagnóstico em andamento.

### ETA

- manutenção na captação;
- falha no conjunto motobomba;
- manutenção operacional na estação de tratamento;
- falha de dosagem/produto químico;
- falha elétrica interna;
- diagnóstico em andamento.

### Rompimento/Vazamento

- rompimento em adutora;
- vazamento em rede de distribuição;
- vazamento em ramal predial;
- manutenção em registro/válvula;
- vazamento ainda em localização.

### Falta De Energia

- interrupção no fornecimento de energia elétrica pela concessionária;
- falha elétrica interna em unidade operacional.

### Furto/Vandalismo

- furto e vandalismo em cabos;
- furto e vandalismo em equipamentos;
- furto e vandalismo em quadro de comando.

## Situações Operacionais

### Diagnóstico

Usar quando a equipe ainda avalia causa, dano ou local.

Frases possíveis:

- `Uma equipe operacional foi destacada para avaliação da ocorrência.`
- `Equipes operacionais atuam no diagnóstico da situação.`

### Reparo

Usar quando a causa é conhecida e há serviço em execução.

Frases possíveis:

- `Equipes operacionais já se encontram no local realizando os reparos necessários.`
- `Equipes operacionais trabalham na manutenção necessária.`

### Concessionária

Usar quando a causa depende de energia externa.

Frase:

```text
O abastecimento será retomado gradativamente após o restabelecimento da energia elétrica.
```

### Peça/Equipamento

Usar quando depende de reposição.

Frase:

```text
O abastecimento será retomado gradativamente após a reposição dos componentes necessários.
```

### Terceiro

Não mencionar `terceiro` no texto público.

Usar:

```text
Equipes operacionais foram destacadas.
```

## Previsão

### Com Previsão

Usar data pública sem ano.

Formato:

```text
desta quinta-feira (21/05), a partir das 18h
```

O usuário informa dia e mês. O sistema calcula o ano internamente para descobrir o dia da semana.

### Sem Previsão

Frase padrão:

```text
O abastecimento será retomado gradativamente após a finalização dos serviços.
```

Exceções:

- concessionária: retorno após energia elétrica;
- peça/equipamento: retorno após reposição de componentes;
- furto/vandalismo: retorno após reposição dos materiais/equipamentos necessários.

## Área Afetada

Usar sempre ao final:

```text
Área afetada: Centro, Matriz.
```

Para toda a cidade:

```text
Área afetada: toda a cidade.
```

Para mais de uma cidade:

```text
Área afetada: municípios de Pinheiro e Presidente Sarney.
```

Para ramal/ligação:

- usar rua, bairro ou trecho;
- não escrever como parada do sistema inteiro.

## Regras Contra Redundância

- Não repetir `serviços` em frases consecutivas.
- Em situação de reparo, preferir `reparos`.
- Em manutenção programada, preferir `intervenção operacional`.
- Se a frase final já fala em reposição, não repetir reposição na frase intermediária.
- Se a situação já explica ausência de previsão, não gerar outra frase explicando o mesmo motivo.

## Casos Específicos

### ETA

Para ETA, usar formulação mais institucional quando possível:

```text
...para execução de serviços de manutenção na captação da Estação de Tratamento de Água (ETA).
```

### Poços

Formatar referências como:

- `P-02`;
- `P-06`;
- `poços P-11 e P-01`.

Aceitar entrada numérica do Campo, mas normalizar no texto.

### Rompimento/Vazamento

Separar causa e sistema afetado.

Exemplo:

- causa: rompimento em adutora;
- sistema que parou: ETA;
- texto: parada emergencial do sistema, devido a rompimento em adutora.

### Ramal Predial

Não usar `parada emergencial do Sistema de Abastecimento de Água`.

Usar:

```text
interrupção localizada no abastecimento em [município], devido a vazamento em ramal predial.
```

### Furto/Vandalismo

Quando envolver equipamento:

```text
furto e vandalismo em equipamentos
```

Se não houver previsão:

```text
O abastecimento será retomado gradativamente após a reposição dos materiais e equipamentos necessários.
```

## Normalização

Texto futuro para fechamento:

```text
A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa que o abastecimento em [área] foi normalizado gradativamente após a conclusão dos serviços.
```

## Pedido De Alteração

Pedido de alteração não é texto público. É mensagem interna da Comunicação para Campo/Gerente.

Deve indicar exatamente o que falta:

- protocolo da concessionária;
- confirmação de área;
- revisão de previsão;
- ajuste de causa;
- informação para nota de esclarecimento.

## Nota De Esclarecimento

Nota de esclarecimento é item separado da fila ASCOM.

Deve:

- ser vinculada à ocorrência;
- explicar atraso ou situação relevante;
- passar pela Comunicação antes de publicar;
- usar os mesmos status: `Pendente`, `Publicado`, `Pedido de alteração`.

## Codificação

Todos os textos visíveis e textos gerados devem ficar em UTF-8 com acentos corretos.

Caracteres quebrados por mojibake são erro de codificação, não problema da fonte.
