# Árvore De Memória

Este arquivo guarda as decisões vigentes em formato de árvore.

## Raiz

COMUNICADOS é uma plataforma para gerir ocorrências de abastecimento e comunicados institucionais.

## 1. Problema Original

- Pedidos de comunicado vinham por WhatsApp.
- Informações chegavam incompletas.
- Comunicação precisava revisar texto sem dados estruturados.
- Gerência e Gestão não tinham visão clara de previsão, atraso e publicação.

## 2. Solução Vigente

- Campo registra ocorrência comunicável.
- Formulário estrutura causa, situação, previsão e área afetada.
- Comunicação recebe fila ASCOM.
- Gerente acompanha municípios.
- Gestão acompanha regionais.
- Todos trabalham sobre a mesma ocorrência.

## 3. Hierarquia

```text
Gestão/Diretor
  -> Regionais
    -> Gerente
      -> Municípios
        -> Campo
```

## 4. Navegação

Barra inferior vigente:

1. Campo.
2. Gerente.
3. Comunicação.
4. Gestão.

## 5. Perfis

### Campo

- Vê município.
- Abre comunicado.
- Atualiza ocorrência.
- Responde pedido de alteração.
- Informa previsão, altera previsão e registra normalização.
- Vê se ASCOM publicou.

### Gerente

- Vê municípios.
- Opera a ocorrência como Campo.
- Solicita posicionamento ao Campo.
- Pode ser cobrado pela Gestão.
- Escreve nota de esclarecimento em caso de prazo estourado.
- Responde cobrança da Gestão dentro da ocorrência.
- Ajusta nota de esclarecimento quando a Comunicação pede alteração.

### Comunicação

- Vê fila ASCOM.
- Publica.
- Pede alteração.
- Não usa estados intermediários complexos.

### Gestão

- Vê regionais.
- Vê números gerais, incluindo fora do prazo e aguardando ASCOM.
- Ao abrir regional, vê painel equivalente ao Gerente.
- Cobra Gerente.

## 6. Status Que Valem

### Ocorrência

- aberta;
- sem_previsao;
- fora_do_prazo;
- fechada.

### Comunicação

- pendente;
- publicado;
- pedido_alteracao.

### Pendência

- previsao;
- atualizacao;
- prazo;
- nota_esclarecimento.

## 7. Status Que Não Devem Voltar

- `operando` como KPI principal;
- `Encarregado` como nome de perfil ou tela;
- `Em edição`;
- `Devolvido`;
- `Aprovado`;
- `Arte gerada` como etapa obrigatória;
- fluxo baseado em status de sistema em vez de ocorrência.

## 8. Solicitar Comunicado

Decisões:

- abre nova ocorrência;
- não atualiza ocorrência existente;
- fluxo é compacto e progressivo;
- programada pula situação;
- previsão usa dia/mês e horário controlado;
- área usa texto direto, `Toda cidade` ou `Mais de uma cidade`;
- ramal é localizado;
- prévia é revisada pela Comunicação.

Atualizações de ocorrência aberta ficam dentro da própria ocorrência no Campo/Gerente, com ações de enviar observação à ASCOM, informar previsão estruturada, alterar previsão estruturada e fechar.

## 9. Comunicação

Decisões:

- pendentes primeiro;
- KPIs da Comunicação também podem filtrar a fila;
- fila inclui comunicados e notas;
- ASCOM edita texto final sem criar status intermediário;
- `Pedido de alteração` substitui devolução;
- pedido de alteração exige motivo estruturado e mensagem objetiva;
- publicar resolve pendências abertas da Comunicação relacionadas ao item;
- Campo/Gerente precisam ver quando foi publicado;
- nota de esclarecimento entra como item próprio;
- Gerente ajusta nota pedida pela Comunicação dentro da ocorrência.
- observações internas enviadas por Campo/Gerente aparecem como contexto para ASCOM.

## 10. Cobranças

Gerente solicita posicionamento ao Campo.

Gestão solicita posicionamento ao Gerente.

Comunicação cobra ajuste quando falta informação para publicar.

Tipos:

- previsão;
- atualização;
- prazo;
- nota de esclarecimento.

## 11. Design

Decisões:

- visual operacional, compacto e claro;
- mobile first;
- Montserrat local;
- azul principal `#2e92ee`;
- cards simples;
- sem landing page;
- sem explicações longas na interface;
- painéis alinhados entre si.

## 12. Banco De Dados

Decisões:

- Supabase fica para depois da validação local;
- ocorrência é a entidade central;
- comunicação e pendências se vinculam à ocorrência;
- regionais agrupam municípios;
- RLS será obrigatória.

## 13. Regra De Atualização

Sempre que o usuário corrigir produto, fluxo, texto, design ou dado:

1. atualizar o documento específico;
2. atualizar `context.md` se a mudança for estrutural;
3. só depois implementar.
