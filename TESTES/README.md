# Testes Do Fluxo COMUNICADOS

Esta pasta guarda os roteiros de teste do produto. Ela fica fora da pasta `MD` para separar documentação de contexto e documentação de validação.

## Arquivos

- `FLUXO_COMPLETO_TESTE.md`: roteiro manual ponta a ponta, por perfil e por situação.
- `MATRIZ_COBERTURA.md`: checklist do que já está funcional, parcial ou pendente.
- `DADOS_DE_TESTE.md`: base inicial mockada e como usá-la nos testes.

## Como Usar

1. Abrir o app em `http://localhost:3000/`.
2. Rodar os testes na ordem do arquivo `FLUXO_COMPLETO_TESTE.md`.
3. Marcar cada item como `Passou`, `Falhou` ou `Parcial`.
4. Quando um teste falhar, conferir a matriz para saber se é bug ou funcionalidade ainda não implementada.

## Observação Importante

O app ainda usa estado local/mockado. Ao recarregar a página, as alterações feitas durante o teste voltam para a base inicial.
