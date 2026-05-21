# Regra Para Referências Do Stitch

Este arquivo define como tratar os materiais gerados pelo Stitch.

## Decisão Vigente

O Stitch é referência visual, não fonte final de implementação.

O React atual deve continuar sendo a base funcional.

## Fluxo Correto

Quando houver novo HTML/design do Stitch:

1. preservar o material original como referência;
2. visualizar e entender proporções, espaçamentos e hierarquia;
3. comparar com o React atual;
4. adaptar manualmente os componentes existentes;
5. manter a lógica do produto intacta.

## O Que Não Fazer

- Não substituir o app inteiro por HTML do Stitch.
- Não copiar CDN de Tailwind, Google Fonts ou Material Symbols para produção.
- Não quebrar navegação, estado ou dados locais para seguir visual estático.
- Não recriar painel isolado incoerente com Campo, Gerente, Comunicação e Gestão.

## Regra Visual Herdada

O painel do gerente do Stitch serviu como base para:

- layout compacto;
- cards claros;
- KPIs pequenos;
- lista de municípios;
- barra inferior mobile;
- uso da marca CAEMA.

Todos os novos painéis devem parecer parte do mesmo produto.

## Estado Atual

As próximas mudanças devem ocorrer nos arquivos React e CSS atuais:

- `src/App.tsx`;
- `src/index.css`;
- `src/features/*`;
- `src/layout/*`.

O Stitch só deve guiar aparência, não arquitetura.
