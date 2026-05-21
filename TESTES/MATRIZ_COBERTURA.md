# Matriz De Cobertura

Esta matriz mostra o que precisa ser testado e o estado atual esperado.

| Área | Teste | Resultado esperado | Estado atual |
|---|---|---|---|
| Login | Tela inicial mockada | Exibe marca CAEMA, e-mail, senha e botão Entrar | Funcional |
| Login | Acesso por e-mail mock | `campo`, `gerente`, `ascom`, `gestao` e `admin` abrem perfis diferentes | Funcional |
| Admin | Login como Admin | Abre direto na tela Admin | Funcional |
| Admin | Usuários mockados | Existe um usuário para Campo, Gerente, Comunicação, Gestão e Admin | Funcional |
| Admin | Abas principais | Usuários, Vínculos, Território, Bairros, Formulário, Comunicação e Auditoria | Funcional |
| Admin | Segurança da interface | Não exibe fonte de dados, ambiente, RLS, caminho de arquivo ou troca de backend | Funcional |
| Admin | Bairros | Mostra somente possíveis duplicidades identificadas, sem `Aprovar`, `Aprovado` ou `Pendente` | Funcional |
| Comunicação | Revisar área afetada | ASCOM confere bairro, rua, localidade e texto antes de publicar | Funcional |
| Navegação | Menu Admin completo | Barra inferior mostra Campo, Gerente, Comunicação, Gestão e Admin apenas para Admin | Funcional |
| Navegação | Menu Campo | Mostra `Ocorrências`, botão azul `+` e `Perfil` | Funcional |
| Navegação | Menu Gerente | Mostra `Gerência`, botão azul `+` e `Perfil` | Funcional |
| Navegação | Menu Gestão | Mostra `Gerências`, botão azul `+` e `Perfil` | Funcional |
| Navegação | Menu ASCOM | Mostra `Comunicados`, botão azul `Pendentes` e `Perfil` | Funcional |
| Perfil | Contato do usuário | Mostra telefone/contato do perfil logado | Funcional |
| Perfil | Lista de contatos | Mostra contatos de Campo, Gerente, ASCOM, Gestão e Admin | Funcional |
| Perfil | Sair do perfil | Botão `Sair do perfil` volta para o login e limpa a rota atual | Funcional |
| Navegação | Botão voltar do navegador | Volta para a rota anterior entre painéis, regionais, municípios e Solicitar Comunicado | Funcional |
| Navegação | URL por tela | Hash muda para `#/campo`, `#/gerente`, `#/comunicacao`, `#/gestao`, `#/admin` e `#/solicitar` | Funcional |
| Campo | Abrir município e ver ocorrências | Lista compacta, KPIs e ações da ocorrência; solicitação fica no `+` inferior | Funcional |
| Campo | Ver status publicado pela ASCOM | Ocorrência mostra `Publicado em data/hora` | Funcional |
| Campo | Ver pedido de alteração | Alerta aparece e botão `Reenviar ASCOM` fica disponível | Funcional |
| Campo | Reenviar para ASCOM | Status volta para pendente e pendência da Comunicação é resolvida | Funcional |
| Campo | Enviar observação à ASCOM | Abre formulário na ocorrência, salva observação e ASCOM vê no item da fila | Funcional |
| Campo | Informar previsão | Abre formulário estruturado, salva previsão e resolve pendência de previsão | Funcional |
| Campo | Alterar previsão | Abre formulário estruturado, troca previsão e resolve pendência de previsão ou prazo | Funcional |
| Campo | Fechar ocorrência | Ocorrência sai da lista aberta e entra como fechada nos resumos | Funcional |
| Solicitação | Criar comunicado emergencial | Nova ocorrência aparece no Campo e na Comunicação | Funcional |
| Solicitação | Criar comunicado programado | Programada pula Situação e entra na fila ASCOM | Funcional |
| Solicitação | Ramal/ligação | Área deve ser localizada, sem Toda cidade ou Mais de uma cidade | Funcional |
| Solicitação | Data e hora | Dia/mês controlados, hora de 06:00 a 22:00 | Funcional |
| Comunicação | Pendentes primeiro | Fila ordena pendentes antes de alteração e publicados | Funcional |
| Comunicação | Publicar comunicado | Campo vê publicado e Gestão/Gerente reduzem aguardando ASCOM | Funcional |
| Comunicação | Pedir alteração | Campo recebe alerta e pendência | Funcional |
| Comunicação | Editar texto final | ASCOM edita e salva texto final de comunicado ou nota antes de publicar | Funcional |
| Gerente | Ver municípios | KPIs e lista de municípios funcionando, sem seção `Pendências e cobranças` | Funcional |
| Gerente | Operar ocorrência | Gerente vê Enviar à ASCOM, Previsão/Alterar previsão, Reenviar ASCOM quando aplicável e Fechar | Funcional |
| Gerente | Solicitar posicionamento ao Campo | Ao abrir município e ocorrência, botão `Solicitar posicionamento` cria pendência no Campo | Funcional |
| Gerente | Solicitação repetida | Clicar `Solicitar posicionamento` não duplica pendência aberta igual na mesma ocorrência | Funcional |
| Gerente | Receber cobrança da Gestão | Cobrança aparece dentro da ocorrência, não em seção separada | Funcional |
| Gerente | Enviar nota de esclarecimento | Fica dentro da ocorrência, entra como nota pendente na ASCOM e pode ser ajustada após pedido de alteração | Funcional |
| Gestão | Ver regionais | Regionais agrupam municípios | Funcional |
| Gestão | Ver atrasadas no geral | KPI `Fora do prazo` aparece na visão geral | Funcional |
| Gestão | Ver aguardando ASCOM | Conta pendente e pedido de alteração | Funcional |
| Gestão | Abrir regional | Abre painel equivalente ao Gerente filtrado pela regional | Funcional |
| Gestão | Solicitar posicionamento ao Gerente | Ao abrir município e ocorrência, botão único `Solicitar posicionamento` cria pendência com destino Gerente | Funcional |
| Autenticação | Perfis reais por login | App ainda está em modo admin local | Pendente |
| Persistência | Manter dados após recarregar | Dados ainda resetam ao recarregar | Pendente |
| Prazo | Calcular atraso por data/hora | Fora do prazo ainda vem do mock/status manual | Pendente |
| Relatórios | Relatórios mensais | Ainda não implementados | Futuro |
