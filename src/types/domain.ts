export type PerfilUsuario = "campo" | "gerente" | "comunicacao" | "gestao" | "admin";

export type ViewId = "campo" | "gerente" | "comunicacao" | "gestao" | "admin" | "solicitar" | "perfil";

export type StatusOcorrencia = "aberta" | "sem_previsao" | "fora_do_prazo" | "fechada";

export type StatusComunicacao = "pendente" | "publicado" | "pedido_alteracao";

export type QueueFilter = "todos" | StatusComunicacao;

export type MotivoAlteracaoComunicacao =
  | "area_afetada"
  | "previsao"
  | "causa"
  | "protocolo_energia"
  | "nota_esclarecimento"
  | "texto_linguagem"
  | "outro";

export type PedidoAlteracaoComunicacao = {
  motivo: MotivoAlteracaoComunicacao;
  mensagem: string;
};

export type TipoPendencia = "previsao" | "atualizacao" | "prazo" | "nota_esclarecimento";

export type OrigemPendencia = "gerente" | "gestao" | "comunicacao";

export type DestinoPendencia = "campo" | "gerente";

export type StatusPendencia = "aberta" | "resolvida";

export type TipoOcorrencia = "emergencial" | "programada" | "programada_recorrente";

export type NaturezaSolicitacao = "emergencial" | "programada";

export type ModoPrevisao = "com_previsao" | "sem_previsao";

export type PrevisaoOcorrencia = {
  modo: ModoPrevisao;
  texto: string;
  data?: string;
  horario?: string;
  horarioFim?: string;
  motivoSemPrevisao?: string;
};

export type MensagemAscom = {
  id: number;
  origem: "campo" | "gerente";
  texto: string;
  criadaEm: string;
};

export type TipoAreaAfetada = "bairros" | "toda_cidade" | "mais_de_uma_cidade";

export type Regional = {
  id: string;
  name: string;
  municipios: string[];
};

export type UsuarioMock = {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  perfil: PerfilUsuario;
  status: "ativo" | "inativo";
  municipios: string[];
  regionais: string[];
  ultimoAcesso: string;
};

export type PendenciaOperacional = {
  id: number;
  tipo: TipoPendencia;
  origem: OrigemPendencia;
  destino: DestinoPendencia;
  status: StatusPendencia;
  mensagem: string;
  criadaEm: string;
  resposta?: string;
  respondidaEm?: string;
};

export type NotaEsclarecimento = {
  id: number;
  texto: string;
  status: StatusComunicacao;
  criadaEm: string;
  publicadaEm?: string;
};

export type Ocorrencia = {
  id: number;
  municipio: string;
  regionalId: string;
  titulo: string;
  contexto: string;
  causaPublica: string;
  situacao: string;
  previsao: string;
  previsaoDetalhada?: PrevisaoOcorrencia;
  area: string;
  status: StatusOcorrencia;
  comunicacaoStatus: StatusComunicacao;
  textoComunicado: string;
  comunicacaoPublicadoEm?: string;
  observacaoInterna?: string;
  mensagensAscom: MensagemAscom[];
  pendencias: PendenciaOperacional[];
  notasEsclarecimento: NotaEsclarecimento[];
};

export type CidadeResumo = {
  name: string;
  regionalId: string;
  regionalName: string;
  openOccurrences: number;
  closedOccurrences: number;
  withoutForecast: number;
  overdue: number;
  pendingCommunication: number;
};

export type RegionalResumo = {
  id: string;
  name: string;
  municipiosCount: number;
  openOccurrences: number;
  withoutForecast: number;
  overdue: number;
  pendingCommunication: number;
};
