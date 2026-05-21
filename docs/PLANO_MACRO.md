# Plano Macro Do Projeto

## 1. Visao Do Produto

O projeto sera uma plataforma de gestao operacional de ocorrencias e comunicados de abastecimento de agua. O objetivo nao e apenas gerar artes de comunicado, mas organizar todo o ciclo: situacao dos sistemas, solicitacao do campo, producao pela comunicacao, acompanhamento da previsao, normalizacao e relatorios para gestao.

O comunicado sera uma consequencia da ocorrencia operacional. A base principal do sistema sera: municipio, sistema, ativo, causa, estagio da equipe, area afetada, previsao, atualizacoes e normalizacao.

## 2. Publicos E Permissoes

### Gerente

- Visualiza os municipios sob sua responsabilidade.
- Acompanha quantidade de sistemas operando, parados, parciais e sem previsao.
- Abre ocorrencias.
- Solicita comunicados.
- Atualiza previsao, diagnostico e normalizacao.
- Pode atuar sobre varios municipios.

### Encarregado

- Visualiza apenas o municipio ou sistemas vinculados.
- Atualiza situacao operacional.
- Abre ocorrencias.
- Solicita comunicados.
- Informa retorno e previsao.

### Comunicacao

- Recebe solicitacoes em uma fila.
- Revisa texto tecnico enviado pelo campo.
- Usa templates institucionais.
- Gera texto final e arte do comunicado.
- Emite atualizacoes, prorrogacoes, cancelamentos e normalizacoes.

### Gestao / Diretoria / PR

- Visualiza dashboard geral.
- Acompanha ocorrencias abertas, atrasos, municipios e sistemas criticos.
- Solicita atencao do gerente ou encarregado.
- Usa link de WhatsApp com mensagem pronta, mantendo o registro da cobranca na plataforma.

### Admin

- Cadastra usuarios, perfis, municipios, bairros, sistemas e vinculos.
- Mantem taxonomia de causas, ativos e templates.
- Revisa dados duplicados, como bairros com nomes parecidos.

## 3. Entidades Principais

- Municipio.
- Bairro.
- Sistema de abastecimento.
- Tipo de ativo.
- Ativo operacional.
- Ocorrencia.
- Area afetada.
- Solicitacao de comunicado.
- Comunicado.
- Atualizacao de ocorrencia.
- Recorrencia programada.
- Cobranca da gestao.
- Usuario, perfil e vinculos.

## 4. Fluxo Operacional Macro

1. Gerente ou encarregado acessa a tela inicial.
2. Visualiza municipios e sistemas sob sua responsabilidade.
3. Atualiza a situacao de um sistema quando ha parada, reducao, manutencao ou risco.
4. O sistema abre ou atualiza uma ocorrencia.
5. Campo informa ativo afetado, causa, estagio da equipe, area afetada e previsao.
6. Se houver impacto publico, o campo solicita comunicado.
7. Comunicacao recebe a solicitacao estruturada.
8. Comunicacao revisa o texto, ajusta linguagem institucional e gera arte.
9. Campo recebe o material final.
10. Ocorrencia continua aberta ate retorno, atualizacao ou normalizacao.
11. Gestao acompanha indicadores em tempo real.
12. Ao final, a ocorrencia alimenta relatorios mensais.

## 5. Estados Macro

### Sistema

- Operando.
- Parado.
- Parcial.
- Em manutencao.
- Normalizando.
- Sem informacao.

### Ocorrencia

- Aberta.
- Aguardando diagnostico.
- Aguardando previsao.
- Com comunicado solicitado.
- Em atendimento pela comunicacao.
- Comunicado entregue.
- Aguardando normalizacao.
- Normalizada.
- Cancelada.

### Comunicado

- Rascunho.
- Em revisao.
- Aprovado.
- Arte gerada.
- Entregue ao campo.
- Cancelado.

## 6. Causas E Estagios

As causas devem ser estruturadas por tipo de ativo:

- Poco.
- Captacao superficial.
- ETA.
- Elevatoria.
- Conjunto motobomba.
- Adutora.
- Rede de distribuicao.
- Reservatorio.
- Sistema eletrico.
- Automacao e telemetria.

Cada causa deve ter:

- causa tecnica;
- causa publica;
- classificacao gerencial;
- ativos relacionados;
- acoes provaveis;
- templates de texto sugeridos.

Classificacoes principais:

- Interna operacional.
- Manutencao preventiva.
- Manutencao corretiva.
- Fator externo / terceiros.
- Concessionaria eletrica.
- Evento climatico / ambiental.
- Seguranca / vandalismo / furto.
- Obra / interferencia externa.
- Causa em diagnostico.

Estagios da equipe:

- Ocorrencia recebida.
- Equipe acionada.
- Equipe em deslocamento.
- Equipe no local.
- Diagnostico em andamento.
- Causa identificada.
- Manutencao em execucao.
- Aguardando peca ou equipamento.
- Aguardando concessionaria.
- Aguardando terceiro.
- Servico concluido.
- Sistema em retomada.
- Abastecimento normalizado.

## 7. Previsao E Atualizacoes

O sistema deve aceitar ocorrencias sem previsao apenas quando houver justificativa estruturada.

Categorias:

- Previsao definida.
- A definir apos diagnostico.
- Condicionada a concessionaria eletrica.
- Condicionada a peca ou equipamento.
- Condicionada ao clima.
- Condicionada a terceiros.
- Prorrogada.
- Retorno gradual.

Quando uma ocorrencia estiver sem previsao, a plataforma deve criar pendencia de atualizacao. A comunicacao pode emitir comunicado inicial sem previsao fechada, mas a ocorrencia deve permanecer em alerta ate receber diagnostico ou nova previsao.

## 8. Bairros E Area Afetada

Municipios e bairros ficarao no Supabase.

Regras macro:

- O gerente digita bairros como etiquetas separadas por virgula ou Enter.
- A plataforma sugere bairros ja cadastrados naquele municipio.
- Bairros novos podem ser cadastrados automaticamente.
- Antes de cadastrar, o sistema compara nomes parecidos.
- Se houver bairro parecido, pergunta se e o mesmo ou se deseja cadastrar novo.
- Bairros novos ou suspeitos ficam pendentes de revisao.
- O comunicado pode simplificar o texto final, mas o banco guarda os bairros estruturados.

Essa base prepara o futuro mapa publico de bairros afetados.

## 9. Paradas Programadas E Recorrentes

O gerente podera cadastrar paradas programadas pontuais e recorrentes.

Regra macro:

- Recorrencia gera rascunho futuro.
- O gerente confirma antes da data.
- Comunicacao revisa e aprova.
- Nada deve ser publicado automaticamente sem validacao humana.

Tipos:

- Parada emergencial.
- Parada programada pontual.
- Parada programada recorrente.
- Manutencao preventiva.
- Manutencao corretiva.
- Atualizacao de previsao.
- Prorrogacao.
- Normalizacao.
- Cancelamento.

## 10. Dashboard Macro

### Gerente

- Municipios atendidos.
- Sistemas por municipio.
- Sistemas parados.
- Sistemas sem previsao.
- Ocorrencias abertas.
- Comunicados solicitados.
- Pendencias de normalizacao.

### Encarregado

- Sistemas vinculados.
- Status atual.
- Proximas acoes.
- Atualizar previsao.
- Marcar normalizado.
- Solicitar comunicado.

### Comunicacao

- Fila de solicitacoes.
- Prioridade.
- Tipo de comunicado.
- Municipio e sistema.
- Texto tecnico original.
- Texto sugerido.
- Tempo de atendimento.
- Historico de comunicados.

### Gestao

- Ocorrencias abertas por municipio.
- Sistemas parados agora.
- Ocorrencias sem previsao.
- Tempo medio ate primeira previsao.
- Tempo medio de resposta da comunicacao.
- Tempo medio ate normalizacao.
- Causas mais frequentes.
- Bairros mais afetados.
- Municipios recorrentes.
- Cobrancas enviadas e respondidas.

## 11. Comunicacao E Motor De Texto

O motor de texto inicial sera baseado em templates, nao em IA livre.

Cada template deve considerar:

- tipo de comunicado;
- tipo de ativo;
- causa publica;
- estagio da equipe;
- previsao;
- area afetada;
- retorno gradual;
- tom institucional.

A IA pode entrar depois como assistente de redacao, mas nunca deve substituir a validacao da comunicacao. Chaves de IA devem ficar fora do frontend, em ambiente seguro no Supabase ou backend.

## 12. Relatorios

Relatorios mensais devem responder:

- Quantos municipios emitiram comunicados.
- Quantos comunicados foram feitos por municipio.
- Quantas ocorrencias foram emergenciais ou programadas.
- Quais causas foram mais frequentes.
- Quais sistemas mais pararam.
- Quais bairros foram mais afetados.
- Quanto tempo levou ate primeira previsao.
- Quanto tempo a comunicacao levou para responder.
- Quanto tempo levou ate normalizacao.
- Quantas ocorrencias ficaram sem previsao.
- Quantos casos dependeram de concessionaria, terceiros, furto ou clima.

## 13. Regras De Seguranca

- Nao exibir regras internas de seguranca na interface operacional.
- Nao salvar chaves secretas, senhas ou tokens no codigo.
- Usar variaveis de ambiente.
- Usar Supabase Auth.
- Habilitar RLS nas tabelas.
- Gerente e encarregado so acessam municipios vinculados.
- Gestao visualiza indicadores, mas nao altera operacao sem permissao.
- Criacao de usuarios e vinculos deve ser documentada para SQL Editor.

## 14. Stack Macro

- React.
- TypeScript.
- Vite.
- Supabase.
- PostgreSQL.
- Row Level Security.
- React Query.
- React Hook Form.
- Zod.
- Recharts.
- Lucide React.
- html-to-image para gerar arte a partir de componente visual.

## 15. Fases Do Projeto

### Fase 1 - Fundacao

- Estrutura React.
- Regras visuais.
- Documentos de produto.
- Modelo macro.
- Protótipo visual estatico.

### Fase 2 - Banco E Acessos

- Tabelas Supabase.
- Perfis.
- Municipios.
- Bairros.
- Sistemas.
- Vinculos de usuarios.
- RLS.

### Fase 3 - Operacao

- Tela do gerente.
- Tela do encarregado.
- Cadastro e atualizacao de ocorrencias.
- Selecao de bairros.
- Sugestao de bairros parecidos.
- Solicitar comunicado.

### Fase 4 - Comunicacao

- Fila.
- Templates.
- Revisao de texto.
- Geracao de imagem.
- Historico.
- Atualizacoes e normalizacoes.

### Fase 5 - Gestao

- Dashboard em tempo real.
- Cobrancas.
- WhatsApp com mensagem pronta.
- Relatorios mensais.

### Fase 6 - Expansoes

- IA assistida.
- WhatsApp Business API.
- Mapa publico de bairros afetados.
- Exportacao PDF/Excel.
- Integracoes com telemetria.

