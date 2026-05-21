import { useMemo, useState } from "react";
import { Check, ChevronRight, Megaphone, PencilLine, RotateCcw, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type {
  MotivoAlteracaoComunicacao,
  NotaEsclarecimento,
  Ocorrencia,
  PedidoAlteracaoComunicacao,
  StatusComunicacao,
  QueueFilter,
} from "../../types/domain";

type CommunicationItemKind = "comunicado" | "nota";

type CommunicationQueueItem = {
  id: string;
  occurrenceId: number;
  noteId?: number;
  kind: CommunicationItemKind;
  status: StatusComunicacao;
  municipio: string;
  titulo: string;
  area: string;
  causaPublica: string;
  previsao: string;
  texto: string;
  observacao?: string;
  mensagensAscom: Ocorrencia["mensagensAscom"];
};

type CommunicationViewProps = {
  ocorrencias: Ocorrencia[];
  onUpdateStatus: (
    occurrenceId: number,
    kind: CommunicationItemKind,
    status: StatusComunicacao,
    noteId?: number,
    pedidoAlteracao?: PedidoAlteracaoComunicacao,
  ) => void;
  onUpdateText: (
    occurrenceId: number,
    kind: CommunicationItemKind,
    text: string,
    noteId?: number,
  ) => void;
  filter: QueueFilter;
  onFilterChange: (filter: QueueFilter) => void;
};



type ChangeRequestDraft = {
  itemId: string;
  motivo: MotivoAlteracaoComunicacao;
  mensagem: string;
};

type TextEditDraft = {
  itemId: string;
  texto: string;
};

const statusOrder: Record<StatusComunicacao, number> = {
  pendente: 0,
  pedido_alteracao: 1,
  publicado: 2,
};

const changeReasonLabels: Record<MotivoAlteracaoComunicacao, string> = {
  area_afetada: "Área afetada",
  previsao: "Previsão",
  causa: "Causa",
  protocolo_energia: "Protocolo de energia",
  nota_esclarecimento: "Nota de esclarecimento",
  texto_linguagem: "Texto/linguagem",
  outro: "Outro",
};

const changeReasonOptions: MotivoAlteracaoComunicacao[] = [
  "area_afetada",
  "previsao",
  "causa",
  "protocolo_energia",
  "nota_esclarecimento",
  "texto_linguagem",
  "outro",
];

export function CommunicationView({ ocorrencias, onUpdateStatus, onUpdateText, filter, onFilterChange }: CommunicationViewProps) {
  const [openItemId, setOpenItemId] = useState<string | null>(null);
  const [changeRequest, setChangeRequest] = useState<ChangeRequestDraft | null>(null);
  const [textEdit, setTextEdit] = useState<TextEditDraft | null>(null);
  const items = useMemo(() => buildCommunicationQueue(ocorrencias), [ocorrencias]);
  const pendentes = items.filter((item) => item.status === "pendente").length;
  const pedidosAlteracao = items.filter((item) => item.status === "pedido_alteracao").length;
  const publicados = items.filter((item) => item.status === "publicado").length;
  const filteredItems = filter === "todos" ? items : items.filter((item) => item.status === filter);
  const orderedItems = useMemo(() => {
    return [...filteredItems].sort((a, b) => statusOrder[a.status] - statusOrder[b.status] || b.occurrenceId - a.occurrenceId);
  }, [filteredItems]);

  function startChangeRequest(item: CommunicationQueueItem) {
    const motivo = item.kind === "nota" ? "nota_esclarecimento" : "area_afetada";
    setOpenItemId(item.id);
    setTextEdit(null);
    setChangeRequest({
      itemId: item.id,
      motivo,
      mensagem: getDefaultChangeMessage(motivo, item.kind),
    });
  }

  function startTextEdit(item: CommunicationQueueItem) {
    setOpenItemId(item.id);
    setChangeRequest(null);
    setTextEdit({
      itemId: item.id,
      texto: item.texto,
    });
  }

  function updateChangeReason(motivo: MotivoAlteracaoComunicacao, itemKind: CommunicationItemKind) {
    setChangeRequest((current) => current ? {
      ...current,
      motivo,
      mensagem: getDefaultChangeMessage(motivo, itemKind),
    } : current);
  }

  function submitChangeRequest(item: CommunicationQueueItem) {
    if (!changeRequest || !changeRequest.mensagem.trim()) return;

    onUpdateStatus(item.occurrenceId, item.kind, "pedido_alteracao", item.noteId, {
      motivo: changeRequest.motivo,
      mensagem: changeRequest.mensagem.trim(),
    });
    setChangeRequest(null);
  }

  function submitTextEdit(item: CommunicationQueueItem) {
    if (!textEdit || !textEdit.texto.trim()) return;

    onUpdateText(item.occurrenceId, item.kind, textEdit.texto, item.noteId);
    setTextEdit(null);
  }

  function publishItem(item: CommunicationQueueItem) {
    onUpdateStatus(item.occurrenceId, item.kind, "publicado", item.noteId);
    if (changeRequest?.itemId === item.id) {
      setChangeRequest(null);
    }
    if (textEdit?.itemId === item.id) {
      setTextEdit(null);
    }
  }

  return (
    <>
      <header className="page-heading">
        <div>
          <h1>ASCOM</h1>
          <p>Fila ASCOM para revisar comunicados, notas e pedidos de alteração</p>
        </div>
      </header>

      <section className="kpi-row" aria-label="Indicadores da comunicação">
        <KpiBox
          label="Pendentes"
          value={pendentes}
          tone="primary"
          Icon={Megaphone}
          isActive={filter === "pendente"}
          onClick={() => onFilterChange(filter === "pendente" ? "todos" : "pendente")}
        />
        <KpiBox
          label="Pedido alteração"
          value={pedidosAlteracao}
          Icon={RotateCcw}
          isActive={filter === "pedido_alteracao"}
          onClick={() => onFilterChange(filter === "pedido_alteracao" ? "todos" : "pedido_alteracao")}
        />
        <KpiBox
          label="Publicados"
          value={publicados}
          Icon={Check}
          isActive={filter === "publicado"}
          onClick={() => onFilterChange(filter === "publicado" ? "todos" : "publicado")}
        />
      </section>

      {orderedItems.length === 0 ? (
        <section className="empty-state" aria-label="Sem comunicados">
          <strong>Nenhum item na fila</strong>
          <span>{getEmptyMessage(filter)}</span>
        </section>
      ) : (
        <section className="occurrence-stack" aria-label="Fila da ASCOM">
          {orderedItems.map((item) => {
            const isOpen = openItemId === item.id;
            const isEditingChangeRequest = changeRequest?.itemId === item.id;
            const isEditingText = textEdit?.itemId === item.id;

            return (
              <article className={isOpen ? "occurrence-card open" : "occurrence-card"} key={item.id}>
                <button
                  className="occurrence-head"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    setOpenItemId(isOpen ? null : item.id);
                    setChangeRequest(null);
                    setTextEdit(null);
                  }}
                >
                  <span>
                    <strong>{item.municipio}</strong>
                    <small>{item.kind === "nota" ? "Nota de esclarecimento" : item.titulo} - {item.area}</small>
                  </span>
                  <span className="occurrence-head-right">
                    <span className={item.kind === "nota" ? "status-pill nota" : "status-pill pendente"}>{item.kind === "nota" ? "Nota" : "Comunicado"}</span>
                    <CommunicationPill status={item.status} />
                    <ChevronRight className={isOpen ? "occurrence-chevron open" : "occurrence-chevron"} size={18} />
                  </span>
                </button>

                {isOpen ? (
                  <>
                    <div className="occurrence-meta">
                      <span>
                        <small>Ocorrência</small>
                        <strong>{item.causaPublica}</strong>
                      </span>
                      <span>
                        <small>Previsão</small>
                        <strong>{item.previsao}</strong>
                      </span>
                      <span>
                        <small>Observação interna</small>
                        <strong>{item.observacao || "Sem observação"}</strong>
                      </span>
                    </div>

                    {item.mensagensAscom.length > 0 ? (
                      <AscomMessageList mensagens={item.mensagensAscom} />
                    ) : null}

                    <p className="communication-preview">{item.texto}</p>

                    {isEditingText && textEdit ? (
                      <div className="text-edit-form" aria-label="Editar texto final">
                        <label>
                          <span>Texto final para publicação</span>
                          <textarea
                            value={textEdit.texto}
                            onChange={(event) => setTextEdit((current) => current ? { ...current, texto: event.target.value } : current)}
                          />
                        </label>

                        <div className="change-request-actions">
                          <button type="button" onClick={() => setTextEdit(null)}>
                            <X size={14} />
                            Cancelar
                          </button>
                          <button type="button" disabled={!textEdit.texto.trim()} onClick={() => submitTextEdit(item)}>
                            <Check size={14} />
                            Salvar texto
                          </button>
                        </div>
                      </div>
                    ) : isEditingChangeRequest && changeRequest ? (
                      <div className="change-request-form" aria-label="Pedido de alteração">
                        <label>
                          <span>Motivo</span>
                          <select
                            value={changeRequest.motivo}
                            onChange={(event) => updateChangeReason(event.target.value as MotivoAlteracaoComunicacao, item.kind)}
                          >
                            {getAvailableReasons(item.kind).map((motivo) => (
                              <option value={motivo} key={motivo}>{changeReasonLabels[motivo]}</option>
                            ))}
                          </select>
                        </label>

                        <label>
                          <span>Mensagem para {item.kind === "nota" ? "Gerente" : "Campo"}</span>
                          <textarea
                            value={changeRequest.mensagem}
                            onChange={(event) => setChangeRequest((current) => current ? { ...current, mensagem: event.target.value } : current)}
                          />
                        </label>

                        <div className="change-request-actions">
                          <button type="button" onClick={() => setChangeRequest(null)}>
                            <X size={14} />
                            Cancelar
                          </button>
                          <button type="button" disabled={!changeRequest.mensagem.trim()} onClick={() => submitChangeRequest(item)}>
                            <RotateCcw size={14} />
                            Enviar pedido
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="occurrence-actions">
                        {item.status !== "publicado" ? (
                          <button type="button" onClick={() => startTextEdit(item)}>
                            <PencilLine size={14} />
                            Editar texto
                          </button>
                        ) : null}
                        {item.status !== "publicado" ? (
                          <button type="button" onClick={() => publishItem(item)}>
                            <Megaphone size={14} />
                            Publicar
                          </button>
                        ) : null}
                        {item.status !== "publicado" && item.status !== "pedido_alteracao" ? (
                          <button type="button" onClick={() => startChangeRequest(item)}>
                            <RotateCcw size={14} />
                            Pedir alteração
                          </button>
                        ) : null}
                      </div>
                    )}
                  </>
                ) : null}
              </article>
            );
          })}
        </section>
      )}
    </>
  );
}

function buildCommunicationQueue(occurrences: Ocorrencia[]): CommunicationQueueItem[] {
  return occurrences.flatMap((occurrence) => {
    const comunicado: CommunicationQueueItem = {
      id: `comunicado-${occurrence.id}`,
      occurrenceId: occurrence.id,
      kind: "comunicado",
      status: occurrence.comunicacaoStatus,
      municipio: occurrence.municipio,
      titulo: occurrence.titulo,
      area: occurrence.area,
      causaPublica: occurrence.causaPublica,
      previsao: occurrence.previsao,
      texto: occurrence.textoComunicado,
      observacao: occurrence.observacaoInterna,
      mensagensAscom: occurrence.mensagensAscom,
    };

    const notas = occurrence.notasEsclarecimento.map((nota) => buildNoteQueueItem(occurrence, nota));

    return [comunicado, ...notas];
  });
}

function buildNoteQueueItem(occurrence: Ocorrencia, nota: NotaEsclarecimento): CommunicationQueueItem {
  return {
    id: `nota-${occurrence.id}-${nota.id}`,
    occurrenceId: occurrence.id,
    noteId: nota.id,
    kind: "nota",
    status: nota.status,
    municipio: occurrence.municipio,
    titulo: "Nota de esclarecimento",
    area: occurrence.area,
    causaPublica: occurrence.causaPublica,
    previsao: occurrence.previsao,
    texto: nota.texto,
    observacao: `Nota enviada pelo gerente em ${nota.criadaEm}`,
    mensagensAscom: occurrence.mensagensAscom,
  };
}

function AscomMessageList({ mensagens }: { mensagens: Ocorrencia["mensagensAscom"] }) {
  return (
    <div className="ascom-message-stack" aria-label="Observações recebidas pela ASCOM">
      <strong>Observações recebidas</strong>
      {mensagens.map((mensagem) => (
        <div className="ascom-message-card" key={mensagem.id}>
          <span>{mensagem.origem === "gerente" ? "Gerente" : "Campo"} - {mensagem.criadaEm}</span>
          <p>{mensagem.texto}</p>
        </div>
      ))}
    </div>
  );
}

function KpiBox({
  label,
  value,
  Icon,
  tone = "secondary",
  isActive,
  onClick,
}: {
  label: string;
  value: number;
  Icon: LucideIcon;
  tone?: "primary" | "secondary";
  isActive?: boolean;
  onClick: () => void;
}) {
  return (
    <button className={isActive ? "kpi-box active filterable" : "kpi-box filterable"} type="button" onClick={onClick}>
      <span>{label}</span>
      <div className="kpi-value">
        <Icon size={18} />
        <strong className={tone === "primary" || isActive ? "primary-text" : ""}>{value}</strong>
      </div>
    </button>
  );
}

function CommunicationPill({ status }: { status: StatusComunicacao }) {
  return <span className={`status-pill ${status}`}>{communicationStatusLabels[status]}</span>;
}

function getAvailableReasons(itemKind: CommunicationItemKind) {
  if (itemKind === "nota") return changeReasonOptions.filter((motivo) => motivo === "nota_esclarecimento" || motivo === "texto_linguagem" || motivo === "outro");
  return changeReasonOptions.filter((motivo) => motivo !== "nota_esclarecimento");
}

function getDefaultChangeMessage(motivo: MotivoAlteracaoComunicacao, itemKind: CommunicationItemKind) {
  const target = itemKind === "nota" ? "a nota de esclarecimento" : "o comunicado";

  const messages: Record<MotivoAlteracaoComunicacao, string> = {
    area_afetada: "Confirmar bairros, ruas ou localidades afetadas antes da publicação.",
    previsao: "Revisar previsão de normalização ou informar que segue sem previsão definida.",
    causa: "Revisar a causa comunicável para evitar informação técnica incompleta ou confusa.",
    protocolo_energia: "Informar protocolo ou confirmação da concessionária de energia.",
    nota_esclarecimento: "Ajustar a nota de esclarecimento com posicionamento objetivo para publicação.",
    texto_linguagem: `Revisar ${target} para adequação ao padrão institucional da CAEMA.`,
    outro: `Detalhar o ajuste necessário em ${target}.`,
  };

  return messages[motivo];
}

function getEmptyMessage(filter: QueueFilter) {
  if (filter === "pendente") return "Não há itens pendentes para revisão da ASCOM.";
  if (filter === "pedido_alteracao") return "Não há pedidos de alteração aguardando correção.";
  if (filter === "publicado") return "Nenhum item publicado neste mock.";
  return "Solicitações do campo e notas do gerente aparecem aqui para a ASCOM.";
}

const communicationStatusLabels: Record<StatusComunicacao, string> = {
  pendente: "Pendente",
  publicado: "Publicado",
  pedido_alteracao: "Pedido de alteração",
};
