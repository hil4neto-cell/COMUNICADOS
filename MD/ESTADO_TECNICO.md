# Estado Técnico Atual

Este arquivo descreve a estrutura técnica do projeto.

## Caminho

```text
C:\Users\HOME\Documents\comunicados
```

## Stack

- React.
- TypeScript.
- Vite.
- CSS próprio em `src/index.css`.
- Dados locais/mockados.
- Supabase instalado, mas ainda não integrado ao fluxo principal.

## Scripts

```powershell
npm.cmd run dev
npm.cmd run build
npm.cmd run preview
```

Para acesso pelo celular na mesma rede:

```powershell
npm.cmd run dev -- --host 0.0.0.0 --port 3000
```

`vite.config.ts` já define:

- `host: "0.0.0.0"`;
- `port: 3000`.

## Dependências Principais

- `react`;
- `react-dom`;
- `lucide-react`;
- `@supabase/supabase-js`;
- `@tanstack/react-query`;
- `react-hook-form`;
- `zod`;
- `recharts`;
- `html-to-image`;
- `date-fns`.

Nem todas são usadas nesta fase. Algumas já estão preparadas para etapas futuras.

## Arquivos De Código

### Base

- `src/main.tsx`: entrada React.
- `src/App.tsx`: estado principal, navegação, rotas por hash, histórico do navegador e handlers.
- `src/index.css`: estilos globais e componentes visuais.
- `src/types/domain.ts`: tipos de domínio.
- `src/data/mockData.ts`: dados locais de regionais, municípios e ocorrências.
- `src/lib/summaries.ts`: cálculos de resumo por município/regional.
- `src/lib/supabase.ts`: cliente Supabase preparado para etapa futura.

### Layout

- `src/layout/AppShell.tsx`: estrutura comum da aplicação.
- `src/layout/DesktopNav.tsx`: navegação desktop.
- `src/layout/MobileNav.tsx`: barra inferior mobile do Admin e menus inferiores específicos por perfil.

### Features

- `src/features/auth/LoginView.tsx`: login mockado com marca CAEMA; o campo de e-mail aceita `campo`, `gerente`, `ascom`, `gestao` e `admin`.
- `src/features/campo/FieldView.tsx`: painel do Campo por município.
- `src/features/gerente/ManagerView.tsx`: painel do Gerente e modo filtrado para Gestão.
- `src/features/gestao/ManagementView.tsx`: tela de regionais.
- `src/features/comunicacao/CommunicationView.tsx`: fila ASCOM.
- `src/features/admin/AdminView.tsx`: mockup Admin com usuários, vínculos, território, bairros, formulário, comunicação, auditoria e sistema.
- `src/features/ocorrencias/OccurrenceList.tsx`: lista de ocorrências.
- `src/features/solicitar-comunicado/RequestComunicadoView.tsx`: fluxo de solicitação.
- `src/features/solicitar-comunicado/requestConfig.ts`: opções e regras do formulário.
- `src/features/solicitar-comunicado/requestTypes.ts`: tipos específicos da solicitação.
- `src/features/solicitar-comunicado/RequestStepper.tsx`: stepper compacto.
- `src/features/solicitar-comunicado/textEngine.ts`: motor de texto local.

## Modelo Local Atual

Tipos principais em `src/types/domain.ts`:

- `PerfilUsuario`;
- `ViewId`;
- `StatusOcorrencia`;
- `StatusComunicacao`;
- `TipoPendencia`;
- `PendenciaOperacional`;
- `NotaEsclarecimento`;
- `Ocorrencia`;
- `CidadeResumo`;
- `RegionalResumo`.

Status atuais:

- ocorrência: `aberta`, `sem_previsao`, `fora_do_prazo`, `fechada`;
- comunicação: `pendente`, `publicado`, `pedido_alteracao`;
- pendência: `previsao`, `atualizacao`, `prazo`, `nota_esclarecimento`.

## Funcionalidades Já Representadas

- Barra inferior Admin: Campo, Gerente, Comunicação, Gestão, Admin.
- Barra inferior Campo: Ocorrências, botão azul `+`, Perfil.
- Barra inferior Gerente: Gerência, botão azul `+`, Perfil.
- Barra inferior Gestão: Gerências, botão azul `+`, Perfil.
- Barra inferior ASCOM: Comunicados, botão azul `Pendentes`, Perfil.
- Login mockado antes dos painéis, com seleção de perfil para teste.
- Perfil Admin abre direto na tela Admin e tem item Admin na navegação.
- Gestão mostra regionais.
- Clique em regional abre visão equivalente ao Gerente.
- Clique em município abre visão do Campo.
- Comunicação lista comunicados e notas.
- Comunicação ordena pendentes primeiro.
- Comunicação pode editar texto final de comunicado ou nota antes da publicação.
- Gerente pode operar a ocorrência com os mesmos controles do Campo.
- Gerente pode solicitar posicionamento ao Campo.
- Gestão pode solicitar posicionamento ao Gerente.
- Gerente pode enviar ou ajustar nota de esclarecimento para Comunicação dentro da ocorrência.
- Gerente pode responder cobrança da Gestão dentro da ocorrência.
- Campo vê status de Comunicação e pendências.
- Campo/Gerente têm ações mockadas dentro da ocorrência para enviar observação à ASCOM, informar previsão estruturada, alterar previsão estruturada e fechar ocorrência com confirmação.
- As ações mockadas do Campo resolvem pendências abertas correspondentes no estado local.
- Observações enviadas à ASCOM aparecem como contexto nos itens da fila de Comunicação.
- Solicitação de comunicado gera texto local por regras.

## Pontos De Atenção

- O fluxo ainda é local/mockado.
- Persistência Supabase deve entrar depois da validação do produto.
- Antes de integrar Supabase, revisar se todos os status e enums estão estáveis.
- Todos os textos devem ficar em UTF-8; se aparecer mojibake em acentos, corrigir o arquivo de origem.

## Build

Comando de verificação:

```powershell
npm.cmd run build
```

Usar este comando depois de alterações em código. Alterações apenas na pasta `MD` não exigem build, mas uma busca por termos antigos deve ser feita.
