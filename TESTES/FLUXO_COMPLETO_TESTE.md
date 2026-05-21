# Fluxo Completo De Teste

Este roteiro valida o arco completo: solicitar, receber, comunicar, pedir alteração, cobrar, responder, publicar, acompanhar Gestão e fechar.

## Antes De Começar

- Abrir `http://localhost:3000/`.
- Se quiser começar limpo, recarregar a página.
- Usar os dados descritos em `DADOS_DE_TESTE.md`.
- Registrar cada cenário como `Passou`, `Falhou` ou `Parcial`.

## 0. Login Mockado

### Passos

1. Abrir o app.
2. Conferir a marca CAEMA.
3. Digitar um acesso mock no e-mail: `campo`, `gerente`, `ascom`, `gestao` ou `admin`.
4. Manter a senha de teste.
5. Clicar `Entrar`.

### Esperado

- O app abre os painéis.
- Com `admin`, o app abre direto na tela Admin e todas as telas ficam disponíveis.
- Com `campo`, abre o Campo com menu `Ocorrências`, `+`, `Perfil`.
- Com `gerente`, abre o Gerente com menu `Gerência`, `+`, `Perfil`.
- Com `ascom`, abre ASCOM com menu `Comunicados`, `Pendentes`, `Perfil`.
- Com `gestao`, abre Gestão com menu `Gerências`, `+`, `Perfil`.

## 0.1. Admin Mockado

### Passos

1. Entrar como `admin`.
2. Conferir indicadores de usuários ativos, sem vínculo, municípios e possíveis duplicidades.
3. Conferir se existe um usuário para cada perfil: Campo, Gerente, Comunicação, Gestão e Admin.
4. Abrir as abas: Usuários, Vínculos, Território, Bairros, Formulário, Comunicação e Auditoria.
5. Confirmar que não aparece configuração técnica de backend, fonte de dados, RLS, ambiente ou caminho de arquivo.
6. Abrir `Bairros` e confirmar que aparecem apenas possíveis duplicidades identificadas pelo sistema.

### Esperado

- A tela permanece compacta no celular.
- A barra inferior mostra também `Admin`.
- Cada aba apresenta dados de mockup sem quebrar layout.
- Admin não permite trocar backend pela interface.
- A aba `Bairros` não mostra `Aprovar`, `Aprovado` ou `Pendente`.
- Duplicidade de bairro não impede criar, revisar ou publicar comunicado.

## 1. Navegação Principal

### Passos

1. Verificar a barra inferior do Admin.
2. Confirmar a ordem: Campo, Gerente, Comunicação, Gestão, Admin.
3. Entrar em cada item.
4. Confirmar que a URL muda a cada tela.
5. Clicar no botão voltar do navegador.
6. Confirmar que volta para a tela anterior.

### Esperado

- Cada tela abre sem erro.
- O item ativo fica destacado.
- A tela não perde o contexto visual.
- O histórico do navegador respeita a ordem de navegação.
- Rotas usam hash, como `#/campo?cidade=Pinheiro` e `#/gestao?regional=baixada`.
- Usuários comuns não veem o menu completo do Admin.

## 2. Campo Recebe A Situação Inicial

### Passos

1. Abrir `Campo`.
2. Conferir o município selecionado, inicialmente Pinheiro.
3. Conferir os KPIs: abertas, sem previsão e atrasadas.
4. Abrir uma ocorrência.

### Esperado

- A ocorrência mostra situação, previsão, área e status do comunicado.
- Ocorrência com pendência mostra marcador de pendência.
- Ocorrência publicada mostra `Publicado em data/hora`.
- Ocorrência com pedido de alteração mostra alerta da ASCOM.

## 3. Solicitar Comunicado Emergencial

### Passos

1. Em Campo, clicar no botão azul `+` do menu inferior.
2. Selecionar localidade `Pinheiro`.
3. Escolher `Emergencial`.
4. Escolher tipo `Poço`.
5. Escolher causa `Falha no CMB`.
6. Informar poço `02` e confirmar no botão pequeno.
7. Escolher situação `Equipe no local realizando reparo`.
8. Escolher `Tem previsão`.
9. Informar data e horário.
10. Confirmar previsão.
11. Informar área `Centro, Matriz`.
12. Confirmar área.
13. Conferir prévia.
14. Clicar `Criar ocorrência`.

### Esperado

- O app volta para Campo.
- A nova ocorrência aparece no topo.
- O status de comunicação fica pendente.
- Em Comunicação, o comunicado aparece na fila ASCOM.
- Em Gerente e Gestão, os números são atualizados.

## 4. Solicitar Comunicado Sem Previsão

### Passos

1. Criar nova solicitação emergencial.
2. Escolher tipo `ETA`.
3. Escolher causa `Ainda não identificado`.
4. Escolher situação de diagnóstico.
5. Confirmar área.
6. Criar ocorrência.

### Esperado

- O fluxo pula previsão quando a situação é diagnóstico.
- A ocorrência nasce como sem previsão.
- O texto público usa retorno após finalização dos serviços ou diagnóstico, sem frase interna.

## 5. Solicitar Comunicado Programado

### Passos

1. Clicar no botão azul `+` do menu inferior.
2. Escolher `Programada`.
3. Escolher tipo `ETA`.
4. Escolher causa de manutenção programada.
5. Confirmar data, início e fim.
6. Informar área.
7. Criar ocorrência.

### Esperado

- A etapa Situação não aparece.
- A previsão exige data, início e fim ou `Sem previsão`.
- O item entra como pendente na Comunicação.

## 6. Testar Ramal Ou Ligação

### Passos

1. Criar solicitação emergencial.
2. Escolher `Rompimento/vazamento`.
3. Escolher `Ramal/ligação`.
4. Seguir até Área.

### Esperado

- Não aparecem botões `Toda a cidade` nem `Mais de uma cidade`.
- A área pede rua, bairro ou trecho.
- O texto usa `interrupção localizada`, não parada do sistema inteiro.

## 7. Comunicação Publica Um Comunicado

### Passos

1. Abrir `Comunicação`.
2. Conferir que os pendentes aparecem primeiro.
3. Abrir um item pendente.
4. Revisar texto, bairro, rua, localidade e área afetada.
5. Se necessário, clicar `Editar texto`, ajustar o texto final e salvar.
6. Clicar `Publicar`.
7. Voltar para Campo do município.

### Esperado

- O item muda para `Publicado`.
- Campo mostra `Publicado em data/hora`.
- `Aguardando ASCOM` reduz nos painéis de Gerente/Gestão.
- A revisão de área é responsabilidade da ASCOM no ato da publicação.

## 8. Comunicação Pede Alteração

### Passos

1. Abrir `Comunicação`.
2. Abrir um comunicado que não esteja em pedido de alteração.
3. Clicar `Pedir alteração`.
4. Ir para Campo do município.

### Esperado

- Campo mostra alerta `Pedido de alteração da ASCOM`.
- A ocorrência mostra botão `Reenviar ASCOM`.
- Há pendência aberta com origem Comunicação.
- O item continua contando como `Aguardando ASCOM`.

## 9. Campo Reenvia Para ASCOM

### Passos

1. Em Campo, abrir a ocorrência com pedido de alteração.
2. Clicar `Reenviar ASCOM`.
3. Voltar para Comunicação.

### Esperado

- Status volta para pendente.
- Pendência da Comunicação fica resolvida.
- Comunicação volta a ver o item como pendente.

### Observação

Hoje o reenvio não abre uma tela para editar os dados antes de reenviar. Isso precisa virar fluxo próprio depois.

## 10. Gerente Solicita Posicionamento Ao Campo

### Passos

1. Abrir `Gerente`.
2. Clicar no município.
3. Abrir a ocorrência.
4. Clicar `Solicitar posicionamento`.
5. Entrar como Campo.
6. Abrir o mesmo município e a mesma ocorrência.
7. Marcar a pendência como respondida.

### Esperado

- Campo recebe pendência com origem Gerente dentro da ocorrência.
- Se já houver pendência aberta igual, o sistema não cria duplicada.
- Ao marcar respondida, a pendência sai da lista aberta.

### Repetir Com

- ocorrência em prazo;
- ocorrência sem previsão;
- ocorrência fora do prazo.

O botão visual continua sendo apenas `Solicitar posicionamento`.

## 11. Gestão Solicita Posicionamento Ao Gerente

### Passos

1. Abrir `Gestão`.
2. Conferir KPIs gerais, incluindo `Fora do prazo` e `Aguardando ASCOM`.
3. Abrir uma regional.
4. Conferir que a tela vira um painel equivalente ao Gerente.
5. Clicar em um município.
6. Abrir uma ocorrência.
7. Clicar `Solicitar posicionamento`.
8. Abrir `Gerente`.

### Esperado

- A cobrança aparece para o Gerente dentro da ocorrência.
- A cobrança não vai direto para Campo.
- A hierarquia respeita Gestão > Gerente > Município.

## 12. Gerente Envia Nota De Esclarecimento

### Passos

1. Abrir `Gerente`.
2. Encontrar ocorrência `fora do prazo`.
3. No campo `Nota de esclarecimento para Comunicação`, escrever um texto.
4. Clicar `Enviar nota à Comunicação`.
5. Abrir `Comunicação`.

### Esperado

- A nota aparece na fila ASCOM como `Nota`.
- Status inicial da nota é pendente.
- Comunicação pode publicar ou pedir alteração.

## 13. Comunicação Publica Nota De Esclarecimento

### Passos

1. Abrir a nota na Comunicação.
2. Clicar `Publicar`.
3. Voltar ao Gerente ou Campo.

### Esperado

- Nota muda para publicada.
- A ocorrência continua vinculada à nota.
- `Aguardando ASCOM` reduz.

## 14. Comunicação Pede Alteração Na Nota

### Passos

1. Abrir uma nota pendente na Comunicação.
2. Clicar `Pedir alteração`.
3. Voltar para Gerente.

### Esperado

- Gerente recebe pendência de ajuste de nota.
- Nota fica com status `Pedido de alteração`.
- Continua contando como aguardando ASCOM.

## 15. Fechar Ocorrência

### Passos

1. Abrir Campo.
2. Abrir uma ocorrência.
3. Clicar `Fechar`.
4. Ir para Gerente.

### Esperado

- A ocorrência sai da lista de abertas do Campo.
- O resumo do município reduz abertas.
- O contador de fechadas aumenta.

## 16. Gestão Vê Regionais E Municípios

### Passos

1. Abrir Gestão.
2. Conferir cards/lista de regionais.
3. Abrir `Regional Baixada`.
4. Conferir municípios da regional.
5. Abrir `Pinheiro`.

### Esperado

- Gestão começa por regionais.
- A regional mostra o que o Gerente vê.
- O município abre a visão de Campo.

## 17. Itens Que Não Podem Passar Batido

Testar também:

- recarregar a página e confirmar que dados voltam ao mock inicial;
- testar no celular pelo IP da máquina;
- confirmar que textos com acentos aparecem corretos;
- confirmar que a barra inferior não cobre botões;
- confirmar que cards longos não quebram o layout;
- confirmar que pendentes aparecem antes de publicados na Comunicação;
- confirmar que `Aguardando ASCOM` conta pendente e pedido de alteração;
- confirmar que pedido de alteração não aparece como `devolvido`;
- confirmar que não existe status `em edição`;
- confirmar que não existe KPI `operando`.

## 18. Lacunas Funcionais Para Completar Depois

Estas lacunas não devem ser marcadas como bug se ainda não foram implementadas, mas precisam entrar no arco final:

- registrar histórico de alterações de situação e previsão;
- `Pedido de alteração` da ASCOM precisa permitir mensagem específica, não apenas texto padrão;
- `Reenviar ASCOM` deveria permitir corrigir dados antes de reenviar;
- prazo fora do prazo ainda não é calculado automaticamente por data/hora;
- não há login/perfis reais, o app roda como admin local;
- não há persistência no Supabase;
- relatórios mensais ainda não existem;
- fechamento não gera comunicado de normalização;
