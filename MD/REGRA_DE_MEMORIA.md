# Regra De Memória Do Projeto

Este arquivo define como decisões do projeto devem ser preservadas para novos chats e novas etapas de implementação.

## Regra Obrigatória

Toda decisão nova do usuário que altere produto, fluxo, design, texto, dados ou regra técnica deve ser registrada na pasta `MD` antes de continuar a implementação.

Decisões importantes não devem ficar apenas na conversa.

## Prioridade De Decisão

Quando houver conflito entre documentos:

1. A decisão mais recente do usuário prevalece.
2. `MD/context.md` é o mapa principal e deve apontar para o arquivo específico correto.
3. O arquivo específico do assunto deve conter a regra detalhada.
4. Código em funcionamento pode revelar desvio, mas não substitui a regra de produto.

## Onde Registrar

- Produto, telas, papéis e fluxo: `MD/PRODUTO_FLUXO.md`.
- Mapa geral e índice da documentação: `MD/context.md`.
- Solicitação de comunicado: `MD/SOLICITAR_COMUNICADO_PLANO.md`.
- Variáveis do formulário: `MD/VARIAVEIS_SOLICITAR_COMUNICADO.md`.
- Motor de texto e taxonomia: `MD/MOTOR_TEXTO_TAXONOMIA.md`.
- Banco/Supabase/RLS: `MD/DADOS_SUPABASE.md`.
- Design/layout/responsividade: `MD/DESIGN_REGRAS.md`.
- Estado do código e comandos: `MD/ESTADO_TECNICO.md`.
- Histórico estruturado de decisões vigentes: `MD/MEMORY_TREE.md`.
- Referência Stitch: `MD/STITCH_BASELINE.md`.

## Regra Para Novo Chat

Em um novo chat, ler primeiro `MD/context.md`. Depois, abrir apenas os arquivos específicos necessários para a tarefa em andamento.
