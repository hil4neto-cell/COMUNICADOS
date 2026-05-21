# Plano Da Tela Solicitar Comunicado

Este arquivo define o fluxo da tela `Solicitar Comunicado`.

## Regra Central

`Solicitar Comunicado` abre uma nova ocorrência comunicável.

Atualizações de ocorrência já aberta devem acontecer dentro da ocorrência, não por este fluxo.

## Direção Da Tela

A tela deve ser compacta, progressiva e orientada por escolhas.

Regras:

- mostrar uma etapa por vez;
- avançar automaticamente quando o usuário escolher uma opção simples;
- não usar botões grandes de `Continuar` e `Voltar`;
- usar stepper compacto no topo;
- mostrar no máximo etapa anterior, atual e próxima;
- permitir retorno pela barra/stepper;
- usar botão pequeno de confirmação apenas quando houver campo de texto, data ou horário.

## Etapas Vigentes

### 1. Natureza

Conteúdo:

- localidade/município;
- botões `Emergencial` e `Programada`.

O município pode vir preenchido pelo contexto atual, mas deve poder ser alterado.

### 2. Tipo

Tipos emergenciais:

- Poço parado;
- ETA parada ou com redução;
- Rompimento/vazamento;
- Falta de energia;
- Furto/vandalismo;
- Outra ocorrência emergencial.

Tipos programados:

- Poço;
- ETA;
- Retirada/reparo de vazamento em rede/adutora;
- Limpeza/manutenção de reservatório;
- Interligação/obra programada;
- Outra manutenção programada.

Não usar `Diagnóstico inicial` como tipo principal. Diagnóstico é situação da ocorrência.

### 3. Causa

A etapa `Causa` coleta o detalhe técnico comunicável.

Exemplos:

- Poço: falha no CMB, sistema elétrico, nível baixo, ainda não identificado.
- ETA: captação, falha no CMB, filtros, dosador/produto químico, sistema elétrico, ainda não identificado.
- Rompimento/vazamento: adutora, rede de distribuição, ramal/ligação, registro/válvula, precisa ser localizado.
- Energia: falta de energia por concessionária ou falha elétrica interna.
- Furto/vandalismo: cabos, bomba/equipamento, quadro de comando, outro item.

Quando a causa exigir referência de ativo:

- Poço: abrir campo `Poço(s)`;
- ETA/captação: abrir campo `ETA`;
- confirmar com botão pequeno dentro do campo.

Para rompimento/vazamento:

- Poço e ETA não são causa do vazamento.
- A causa é adutora, rede, ramal, registro/válvula ou precisa ser localizado.
- Se a parada afetar poço ou ETA, isso entra como pergunta complementar: `Qual sistema parou?`.
- Ramal/ligação é ocorrência localizada e não deve perguntar `Qual sistema parou?`.

### 4. Situação

Programada pula esta etapa.

Situações por intenção operacional:

- equipe se deslocando para diagnóstico;
- equipe no local realizando diagnóstico;
- equipe se deslocando para reparo;
- equipe no local realizando reparo;
- aguardando concessionária de energia;
- aguardando peça/equipamento;
- aguardando reposição por furto/vandalismo.

Regras:

- causa ainda não identificada mostra apenas diagnóstico;
- vazamento que precisa ser localizado mostra apenas diagnóstico/localização;
- falta de energia por concessionária mostra apenas aguardar concessionária;
- causas elétricas internas usam diagnóstico e reparo elétrico;
- situações de diagnóstico pulam previsão;
- situações de reparo podem pedir previsão;
- aguardando concessionária pula previsão;
- aguardando peça pode pular previsão, exceto furto/vandalismo com reposição quando pode haver prazo.

### 5. Previsão

Quando houver previsão:

- o usuário escolhe dia e mês;
- o ano não aparece, mas é calculado internamente;
- mês permitido: atual ou seguinte;
- dias passados no mês atual não são permitidos;
- horário deve vir de lista controlada de 30 em 30 minutos, entre `06:00` e `22:00`;
- a etapa só avança após botão pequeno de confirmação.

Quando não houver previsão:

- usar motivo estruturado, não texto livre amplo;
- se a situação já explica a falta de previsão, não perguntar o motivo de novo;
- texto público padrão: `O abastecimento será retomado gradativamente após a finalização dos serviços.`

Exceções:

- concessionária: retorno condicionado ao retorno da energia elétrica;
- furto/vandalismo: retorno condicionado à reposição dos materiais/equipamentos necessários;
- peça/equipamento: retorno condicionado à reposição dos componentes necessários.

Para programada:

- coletar data;
- coletar início;
- coletar fim ou `Sem previsão`;
- se fim for `Sem previsão`, usar texto de retorno após finalização dos serviços.

### 6. Área Afetada

Regra geral:

- mostrar caixa de texto para bairros/área afetada;
- manter botões `Toda a cidade` e `Mais de uma cidade`;
- ao escolher `Toda a cidade`, limpar/desativar área textual;
- ao escolher `Mais de uma cidade`, pedir municípios/áreas atendidas.

Exceção:

- ramal/ligação é ocorrência localizada;
- nesse caso, não mostrar `Toda a cidade` nem `Mais de uma cidade`;
- usar placeholder `Rua, bairro ou trecho afetado`.

### 7. Prévia

Mostrar texto gerado pelo motor.

Regras:

- Campo/Gerente vê a prévia;
- Campo/Gerente pode adicionar observação interna;
- Campo/Gerente não substitui o texto institucional final;
- Comunicação revisa e define a versão publicada.

## Comportamento Da Prévia

O texto deve seguir padrão institucional:

```text
A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa...
```

Evitar:

- `foi registrada uma ocorrência`;
- linguagem de bastidor;
- siglas sem necessidade no texto público;
- repetição de `serviços` em frases próximas.

Detalhes completos ficam em `MD/MOTOR_TEXTO_TAXONOMIA.md`.

## Validações Obrigatórias

- Localidade obrigatória.
- Natureza obrigatória.
- Tipo obrigatório.
- Causa obrigatória.
- Situação obrigatória apenas quando aplicável.
- Previsão obrigatória quando a situação permitir previsão.
- Motivo de sem previsão obrigatório quando não for derivado da situação.
- Área obrigatória, salvo `Toda a cidade`.
- Para `Mais de uma cidade`, lista de municípios/áreas é obrigatória.
- Para ramal/ligação, área localizada é obrigatória.

## Exemplos De Caminho

### Poço Emergencial Sem Previsão

1. Localidade: Pinheiro.
2. Natureza: Emergencial.
3. Tipo: Poço parado.
4. Causa: ainda não identificado.
5. Situação: equipe no local realizando diagnóstico.
6. Previsão: pulada.
7. Área: Centro, Matriz.
8. Prévia gerada.

### ETA Programada

1. Localidade: Pinheiro.
2. Natureza: Programada.
3. Tipo: ETA.
4. Causa: manutenção operacional.
5. Situação: pulada.
6. Previsão: dia, início e fim.
7. Área: bairros altos.
8. Prévia gerada.

### Vazamento Em Ramal

1. Localidade: Pinheiro.
2. Natureza: Emergencial.
3. Tipo: Rompimento/vazamento.
4. Causa: ramal/ligação.
5. Situação: diagnóstico ou reparo.
6. Previsão: conforme situação.
7. Área: rua, bairro ou trecho.
8. Prévia gerada.

## Relação Com A Fila ASCOM

Ao finalizar:

- criar ocorrência;
- criar comunicado com status `pendente`;
- incrementar `Aguardando ASCOM`;
- permitir que Comunicação publique ou peça alteração;
- Campo/Gerente devem ver o status atualizado.
