import { useState } from "react";
import { Check, ChevronRight, X } from "lucide-react";
import type { MensagemAscom, Ocorrencia, PendenciaOperacional, PrevisaoOcorrencia, StatusComunicacao, StatusOcorrencia, TipoPendencia } from "../../types/domain";
import { timeOptions } from "../solicitar-comunicado/requestConfig";
import { buildForecastDetails } from "../solicitar-comunicado/textEngine";

type OccurrenceListProps = {
  ocorrencias: Ocorrencia[];
  viewerMode?: "campo" | "gerente" | "gestao" | "admin";
  onChargeOccurrence?: (occurrence: Ocorrencia) => void;
  onCloseOccurrence?: (id: number) => void;
  onResendCommunication?: (id: number) => void;
  onResolvePending?: (occurrenceId: number, pendingId: number) => void;
  onUpdateForecast?: (id: number, forecast: PrevisaoOcorrencia, mode: "informar" | "alterar") => void;
  onSendAscomObservation?: (id: number, origin: MensagemAscom["origem"], text: string) => void;
  onSubmitClarificationNote?: (id: number, text: string) => void;
  onRespondPending?: (occurrenceId: number, pendingId: number, response: string) => void;
};

type FieldAction = "previsao" | "alterar_previsao" | "fechar";
type AscomActionMode = "observacao" | "nota";
type ManagerAction = "nota" | "responder_gestao";

type FieldActionDraft = {
  occurrenceId: number;
  action: FieldAction;
  forecastMode: "com_previsao" | "sem_previsao";
  forecastDate: string;
  forecastTime: string;
  noForecastReason: string;
};

type AscomActionDraft = {
  occurrenceId: number;
  mode: AscomActionMode;
  value: string;
};

type ManagerActionDraft = {
  occurrenceId: number;
  action: ManagerAction;
  value: string;
  pendingId?: number;
};

export function OccurrenceList({
  ocorrencias,
  viewerMode = "campo",
  onChargeOccurrence,
  onCloseOccurrence,
  onResendCommunication,
  onResolvePending,
  onUpdateForecast,
  onSendAscomObservation,
  onSubmitClarificationNote,
  onRespondPending,
}: OccurrenceListProps) {
  const [openOccurrenceId, setOpenOccurrenceId] = useState<number | null>(null);
  const [fieldAction, setFieldAction] = useState<FieldActionDraft | null>(null);
  const [ascomAction, setAscomAction] = useState<AscomActionDraft | null>(null);
  const [managerAction, setManagerAction] = useState<ManagerActionDraft | null>(null);
  const [pendingResponse, setPendingResponse] = useState<{
    occurrenceId: number;
    pendingId: number;
    value: string;
    title: string;
    placeholder: string;
    helpText: string;
  } | null>(null);
  const canRequestPositioning = viewerMode === "gerente" || viewerMode === "gestao";
  const canOperateOccurrence = viewerMode === "campo" || viewerMode === "gerente";

  function startFieldAction(occurrence: Ocorrencia, action: FieldAction) {
    const currentForecast = occurrence.previsaoDetalhada;

    setManagerAction(null);
    setAscomAction(null);
    setPendingResponse(null);
    setFieldAction({
      occurrenceId: occurrence.id,
      action,
      forecastMode: currentForecast?.modo || "com_previsao",
      forecastDate: currentForecast?.data || getTodayInputValue(),
      forecastTime: currentForecast?.horario || "",
      noForecastReason: currentForecast?.motivoSemPrevisao || "",
    });
  }

  function closeFieldAction() {
    setFieldAction(null);
  }

  function startAscomAction(occurrence: Ocorrencia, mode: AscomActionMode) {
    const editableNote = occurrence.notasEsclarecimento.find((note) => note.status !== "publicado");

    setFieldAction(null);
    setManagerAction(null);
    setPendingResponse(null);
    setAscomAction({
      occurrenceId: occurrence.id,
      mode,
      value: mode === "nota" ? editableNote?.texto || "" : "",
    });
  }

  function closeAscomAction() {
    setAscomAction(null);
  }

  function startManagementResponse(occurrence: Ocorrencia, pending: PendenciaOperacional) {
    setFieldAction(null);
    setAscomAction(null);
    setPendingResponse(null);
    setManagerAction({
      occurrenceId: occurrence.id,
      action: "responder_gestao",
      value: "",
      pendingId: pending.id,
    });
  }

  function closeManagerAction() {
    setManagerAction(null);
  }

  function startPendingResponse(occurrence: Ocorrencia, pending: PendenciaOperacional) {
    setFieldAction(null);
    setAscomAction(null);
    setManagerAction(null);
    
    const title = pending.tipo === "atualizacao" ? "Atualizar Situação" : "Responder Pendência";
    const placeholder = pending.tipo === "atualizacao" 
      ? "Explique como está a situação atual do conserto..." 
      : "Digite sua resposta...";
    const helpText = "Sua resposta será registrada no histórico e enviada para quem solicitou.";

    setPendingResponse({
      occurrenceId: occurrence.id,
      pendingId: pending.id,
      value: "",
      title,
      placeholder,
      helpText,
    });
  }

  function closePendingResponse() {
    setPendingResponse(null);
  }

  function submitPendingResponse(occurrence: Ocorrencia) {
    if (!pendingResponse || pendingResponse.occurrenceId !== occurrence.id || !pendingResponse.value.trim()) return;

    onRespondPending?.(occurrence.id, pendingResponse.pendingId, pendingResponse.value);
    closePendingResponse();
  }

  function submitFieldAction(occurrence: Ocorrencia) {
    if (!fieldAction || fieldAction.occurrenceId !== occurrence.id) return;

    if (fieldAction.action === "fechar") {
      onCloseOccurrence?.(occurrence.id);
      closeFieldAction();
      return;
    }

    if (fieldAction.forecastMode === "com_previsao" && (!fieldAction.forecastDate || !fieldAction.forecastTime)) return;
    if (fieldAction.forecastMode === "sem_previsao" && !fieldAction.noForecastReason.trim()) return;

    onUpdateForecast?.(
      occurrence.id,
      buildForecastDetails({
        modo: fieldAction.forecastMode,
        data: fieldAction.forecastDate,
        horario: fieldAction.forecastTime,
        motivoSemPrevisao: fieldAction.noForecastReason,
      }),
      fieldAction.action === "previsao" ? "informar" : "alterar",
    );

    closeFieldAction();
  }

  function submitAscomAction(occurrence: Ocorrencia) {
    if (!ascomAction || ascomAction.occurrenceId !== occurrence.id || !ascomAction.value.trim()) return;

    if (ascomAction.mode === "nota") {
      onSubmitClarificationNote?.(occurrence.id, ascomAction.value);
    } else {
      onSendAscomObservation?.(occurrence.id, viewerMode === "gerente" ? "gerente" : "campo", ascomAction.value);
    }

    closeAscomAction();
  }

  function submitManagerAction(occurrence: Ocorrencia) {
    if (!managerAction || managerAction.occurrenceId !== occurrence.id || !managerAction.value.trim()) return;

    if (managerAction.action === "nota") {
      onSubmitClarificationNote?.(occurrence.id, managerAction.value);
      closeManagerAction();
      return;
    }

    if (managerAction.pendingId) {
      onRespondPending?.(occurrence.id, managerAction.pendingId, managerAction.value);
    }

    closeManagerAction();
  }

  if (ocorrencias.length === 0) {
    return (
      <section className="empty-state" aria-label="Sem ocorrências abertas">
        <strong>Nenhuma ocorrência aberta</strong>
        <span>Quando uma nova ocorrência for solicitada, ela aparece aqui para acompanhamento.</span>
      </section>
    );
  }

  return (
    <section className="occurrence-stack" aria-label="Ocorrências abertas">
      {ocorrencias.map((occurrence) => {
        const isOpen = openOccurrenceId === occurrence.id;
        const openPendings = getUniqueOpenPendings(occurrence.pendencias, viewerMode);
        const hasNoteChangeRequest = occurrence.notasEsclarecimento.some((note) => note.status === "pedido_alteracao");
        const canSendClarificationNote = viewerMode === "gerente"
          && Boolean(onSubmitClarificationNote)
          && (occurrence.status === "fora_do_prazo" || hasNoteChangeRequest || occurrence.notasEsclarecimento.length > 0);

        return (
          <article className={isOpen ? "occurrence-card open" : "occurrence-card"} key={occurrence.id}>
            <button
              className="occurrence-head"
              type="button"
              aria-expanded={isOpen}
              onClick={() => {
                setOpenOccurrenceId(isOpen ? null : occurrence.id);
                setFieldAction(null);
                setAscomAction(null);
                setManagerAction(null);
                setPendingResponse(null);
              }}
            >
              <span>
                <strong>{occurrence.titulo}</strong>
                <small>{occurrence.contexto} - {occurrence.causaPublica}</small>
              </span>
              <span className="occurrence-head-right">
                {openPendings.length > 0 ? <span className="status-pill pedido_alteracao">{openPendings.length} pendência</span> : null}
                <StatusPill status={occurrence.status} />
                <ChevronRight className={isOpen ? "occurrence-chevron open" : "occurrence-chevron"} size={18} />
              </span>
            </button>

            {isOpen ? (
              <>
                <div className="occurrence-meta">
                  <span>
                    <small>Situação</small>
                    <strong>{occurrence.situacao}</strong>
                  </span>
                  <span>
                    <small>Previsão</small>
                    <strong>{occurrence.previsao}</strong>
                  </span>
                  <span>
                    <small>Área</small>
                    <strong>{occurrence.area}</strong>
                  </span>
                  <span>
                    <small>Comunicado</small>
                    <strong>{getCommunicationLabel(occurrence)}</strong>
                  </span>
                </div>

                {occurrence.comunicacaoStatus === "pedido_alteracao" ? (
                  <div className="communication-change-box">
                    <strong>Pedido de alteração da ASCOM</strong>
                    <span>{occurrence.observacaoInterna || "Revise as informações do comunicado e reenvie para a ASCOM."}</span>
                  </div>
                ) : null}

                {occurrence.notasEsclarecimento.length > 0 ? (
                  <ClarificationNoteList notes={occurrence.notasEsclarecimento} />
                ) : null}

                {openPendings.length > 0 ? (
                  <div className="pending-stack" aria-label="Pendências da ocorrência">
                    {openPendings.map((pending) => (
                      <PendingBox
                        key={pending.id}
                        pending={pending}
                        actionLabel={getPendingActionLabel(pending, viewerMode)}
                        onResolve={() => {
                          if (viewerMode === "campo" || viewerMode === "gerente") {
                            if (pending.tipo === "previsao" || pending.tipo === "prazo") {
                              startFieldAction(occurrence, occurrence.status === "sem_previsao" ? "previsao" : "alterar_previsao");
                              return;
                            }
                            if (pending.tipo === "nota_esclarecimento" && viewerMode === "gerente") {
                              startAscomAction(occurrence, "nota");
                              return;
                            }
                            if (pending.tipo === "atualizacao") {
                              startPendingResponse(occurrence, pending);
                              return;
                            }
                          }
                          
                          if (shouldRespondToManagement(pending, viewerMode)) {
                            startManagementResponse(occurrence, pending);
                          } else {
                            onResolvePending?.(occurrence.id, pending.id);
                          }
                        }}
                      />
                    ))}
                  </div>
                ) : null}

                {canOperateOccurrence || canRequestPositioning ? (
                  <>
                    <div className="occurrence-actions">
                      {canOperateOccurrence ? (
                        <>
                          <button type="button" onClick={() => startAscomAction(occurrence, hasNoteChangeRequest ? "nota" : "observacao")}>
                            {hasNoteChangeRequest ? "Ajustar nota" : "Enviar à ASCOM"}
                          </button>
                          {occurrence.status === "sem_previsao" ? (
                            <button type="button" onClick={() => startFieldAction(occurrence, "previsao")}>Previsão</button>
                          ) : (
                            <button type="button" onClick={() => startFieldAction(occurrence, "alterar_previsao")}>Alterar previsão</button>
                          )}
                          {occurrence.comunicacaoStatus === "pedido_alteracao" ? (
                            <button type="button" onClick={() => onResendCommunication?.(occurrence.id)}>Reenviar ASCOM</button>
                          ) : null}
                          <button type="button" onClick={() => startFieldAction(occurrence, "fechar")}>Fechar</button>
                        </>
                      ) : null}
                      {canRequestPositioning ? (
                        <button type="button" onClick={() => onChargeOccurrence?.(occurrence)}>Solicitar posicionamento</button>
                      ) : null}
                    </div>

                    {ascomAction?.occurrenceId === occurrence.id ? (
                      <AscomActionForm
                        canSendNote={canSendClarificationNote}
                        mode={ascomAction.mode}
                        value={ascomAction.value}
                        onCancel={closeAscomAction}
                        onChange={(value) => setAscomAction((current) => current ? { ...current, value } : current)}
                        onModeChange={(mode) => setAscomAction((current) => current ? {
                          ...current,
                          mode,
                          value: mode === "observacao" ? "" : current.value,
                        } : current)}
                        onSubmit={() => submitAscomAction(occurrence)}
                      />
                    ) : null}

                    {fieldAction?.occurrenceId === occurrence.id ? (
                      <FieldActionForm
                        action={fieldAction.action}
                        forecastMode={fieldAction.forecastMode}
                        forecastDate={fieldAction.forecastDate}
                        forecastTime={fieldAction.forecastTime}
                        noForecastReason={fieldAction.noForecastReason}
                        onCancel={closeFieldAction}
                        onChange={(changes) => setFieldAction((current) => current ? { ...current, ...changes } : current)}
                        onSubmit={() => submitFieldAction(occurrence)}
                      />
                    ) : null}

                    {managerAction?.occurrenceId === occurrence.id ? (
                      <ManagerActionForm
                        action={managerAction.action}
                        value={managerAction.value}
                        onCancel={closeManagerAction}
                        onChange={(value) => setManagerAction((current) => current ? { ...current, value } : current)}
                        onSubmit={() => submitManagerAction(occurrence)}
                      />
                    ) : null}

                    {pendingResponse?.occurrenceId === occurrence.id ? (
                      <PendingResponseForm
                        title={pendingResponse.title}
                        placeholder={pendingResponse.placeholder}
                        helpText={pendingResponse.helpText}
                        value={pendingResponse.value}
                        onCancel={closePendingResponse}
                        onChange={(value) => setPendingResponse((current) => current ? { ...current, value } : current)}
                        onSubmit={() => submitPendingResponse(occurrence)}
                      />
                    ) : null}
                  </>
                ) : null}
              </>
            ) : null}
          </article>
        );
      })}
    </section>
  );
}

function FieldActionForm({
  action,
  forecastMode,
  forecastDate,
  forecastTime,
  noForecastReason,
  onCancel,
  onChange,
  onSubmit,
}: {
  action: FieldAction;
  forecastMode: "com_previsao" | "sem_previsao";
  forecastDate: string;
  forecastTime: string;
  noForecastReason: string;
  onCancel: () => void;
  onChange: (changes: Partial<Omit<FieldActionDraft, "occurrenceId" | "action">>) => void;
  onSubmit: () => void;
}) {
  if (action === "fechar") {
    return (
      <div className="field-action-form close-confirm-box">
        <strong>Fechar ocorrência?</strong>
        <p>A ocorrência sai da lista aberta e as pendências do Campo ficam resolvidas neste mock.</p>
        <div className="field-action-actions">
          <button type="button" onClick={onCancel}>
            <X size={14} />
            Cancelar
          </button>
          <button type="button" onClick={onSubmit}>
            <Check size={14} />
            Confirmar
          </button>
        </div>
      </div>
    );
  }

  const canSubmit = forecastMode === "com_previsao"
    ? Boolean(forecastDate && forecastTime)
    : Boolean(noForecastReason.trim());

  return (
    <div className="field-action-form">
      <strong>{fieldActionLabels[action]}</strong>

      <div className="field-action-mode-grid" aria-label="Tipo de previsão">
        <button
          type="button"
          className={forecastMode === "com_previsao" ? "active" : ""}
          onClick={() => onChange({ forecastMode: "com_previsao" })}
        >
          Com previsão
        </button>
        <button
          type="button"
          className={forecastMode === "sem_previsao" ? "active" : ""}
          onClick={() => onChange({ forecastMode: "sem_previsao" })}
        >
          Sem previsão
        </button>
      </div>

      {forecastMode === "com_previsao" ? (
        <div className="forecast-action-grid">
          <label>
            <span>Data</span>
            <input
              type="date"
              value={forecastDate}
              onChange={(event) => onChange({ forecastDate: event.target.value })}
            />
          </label>
          <label>
            <span>Horário</span>
            <select value={forecastTime} onChange={(event) => onChange({ forecastTime: event.target.value })}>
              <option value="">Selecionar</option>
              {timeOptions.map((option) => (
                <option value={option.id} key={option.id}>{option.label}</option>
              ))}
            </select>
          </label>
        </div>
      ) : (
        <label>
          <span>Motivo da falta de previsão</span>
          <textarea
            value={noForecastReason}
            onChange={(event) => onChange({ noForecastReason: event.target.value })}
            placeholder="Explique por que ainda não há previsão segura"
          />
        </label>
      )}

      <p className="forecast-structured-note">A previsão é salva em campos estruturados; o texto público é gerado a partir desses dados.</p>

      <div className="field-action-actions">
        <button type="button" onClick={onCancel}>
          <X size={14} />
          Cancelar
        </button>
        <button type="button" disabled={!canSubmit} onClick={onSubmit}>
          <Check size={14} />
          Salvar
        </button>
      </div>
    </div>
  );
}

function AscomActionForm({
  canSendNote,
  mode,
  value,
  onCancel,
  onChange,
  onModeChange,
  onSubmit,
}: {
  canSendNote: boolean;
  mode: AscomActionMode;
  value: string;
  onCancel: () => void;
  onChange: (value: string) => void;
  onModeChange: (mode: AscomActionMode) => void;
  onSubmit: () => void;
}) {
  return (
    <div className="field-action-form ascom-action-form">
      {canSendNote ? (
        <div className="field-action-mode-grid" aria-label="Tipo de envio para ASCOM">
          <button type="button" className={mode === "observacao" ? "active" : ""} onClick={() => onModeChange("observacao")}>
            Observação
          </button>
          <button type="button" className={mode === "nota" ? "active" : ""} onClick={() => onModeChange("nota")}>
            Nota
          </button>
        </div>
      ) : null}

      <label>
        <span>{mode === "nota" ? "Nota para revisão da ASCOM" : "Observação interna para ASCOM"}</span>
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={mode === "nota" ? "Escreva o posicionamento para a ASCOM revisar" : "Escreva o contexto ou pedido de nota para a ASCOM"}
        />
      </label>

      <p>{mode === "nota" ? "A nota entra na fila da ASCOM como item publicável." : "A observação aparece para a ASCOM como contexto interno e não vira publicação automática."}</p>

      <div className="field-action-actions">
        <button type="button" onClick={onCancel}>
          <X size={14} />
          Cancelar
        </button>
        <button type="button" disabled={!value.trim()} onClick={onSubmit}>
          <Check size={14} />
          Enviar
        </button>
      </div>
    </div>
  );
}

function ManagerActionForm({
  action,
  value,
  onCancel,
  onChange,
  onSubmit,
}: {
  action: ManagerAction;
  value: string;
  onCancel: () => void;
  onChange: (value: string) => void;
  onSubmit: () => void;
}) {
  const isNote = action === "nota";

  return (
    <div className={isNote ? "field-action-form manager-action-form" : "field-action-form manager-action-form management-response-form"}>
      <label>
        <span>{isNote ? "Nota de esclarecimento para Comunicação" : "Resposta para Gestão"}</span>
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={isNote ? "Escreva o posicionamento que a ASCOM deve revisar" : "Explique o posicionamento da gerência"}
        />
      </label>
      <p>{isNote ? "A nota fica vinculada à ocorrência e entra na fila ASCOM como pendente." : "A resposta resolve a solicitação da Gestão neste mock."}</p>
      <div className="field-action-actions">
        <button type="button" onClick={onCancel}>
          <X size={14} />
          Cancelar
        </button>
        <button type="button" disabled={!value.trim()} onClick={onSubmit}>
          <Check size={14} />
          {isNote ? "Enviar nota" : "Responder"}
        </button>
      </div>
    </div>
  );
}

function ClarificationNoteList({ notes }: { notes: Ocorrencia["notasEsclarecimento"] }) {
  const orderedNotes = [...notes].sort((a, b) => b.id - a.id);

  return (
    <div className="clarification-note-stack" aria-label="Notas de esclarecimento">
      {orderedNotes.map((note) => (
        <div className="clarification-note-card" key={note.id}>
          <div>
            <strong>Nota de esclarecimento</strong>
            <span className={`status-pill ${note.status}`}>{noteStatusLabels[note.status]}</span>
          </div>
          <p>{note.texto}</p>
          <small>{note.status === "publicado" && note.publicadaEm ? `Publicado em ${note.publicadaEm}` : `Enviado em ${note.criadaEm}`}</small>
        </div>
      ))}
    </div>
  );
}

function shouldShowPending(pending: PendenciaOperacional, viewerMode: NonNullable<OccurrenceListProps["viewerMode"]>) {
  if (pending.status !== "aberta") return false;
  if (viewerMode === "campo") return pending.destino === "campo";
  if (viewerMode === "gerente") return pending.destino === "campo" || pending.destino === "gerente";
  if (viewerMode === "gestao") return pending.destino === "gerente";
  return true;
}

function getUniqueOpenPendings(pendings: PendenciaOperacional[], viewerMode: NonNullable<OccurrenceListProps["viewerMode"]>) {
  const seen = new Set<string>();

  return pendings.filter((pending) => {
    if (!shouldShowPending(pending, viewerMode)) return false;

    const key = `${pending.tipo}-${pending.origem}-${pending.destino}`;
    if (seen.has(key)) return false;

    seen.add(key);
    return true;
  });
}

function shouldRespondToManagement(pending: PendenciaOperacional, viewerMode: NonNullable<OccurrenceListProps["viewerMode"]>) {
  return viewerMode === "gerente" && pending.origem === "gestao" && pending.destino === "gerente";
}

function getPendingActionLabel(pending: PendenciaOperacional, viewerMode: NonNullable<OccurrenceListProps["viewerMode"]>) {
  if (viewerMode === "campo" || viewerMode === "gerente") {
    if (pending.tipo === "previsao" || pending.tipo === "prazo") {
      return "Informar previsão";
    }
    if (pending.tipo === "atualizacao") {
      return "Escrever atualização";
    }
    if (pending.tipo === "nota_esclarecimento" && viewerMode === "gerente") {
      return "Ajustar nota";
    }
  }
  return shouldRespondToManagement(pending, viewerMode) ? "Responder gestão" : "Marcar respondida";
}

function PendingBox({ pending, actionLabel, onResolve }: { pending: PendenciaOperacional; actionLabel: string; onResolve: () => void }) {
  return (
    <div className="pending-box">
      <span>{pendingTypeLabels[pending.tipo]}</span>
      <strong>{sourceLabels[pending.origem]}</strong>
      <p>{pending.mensagem}</p>
      <button type="button" onClick={onResolve}>{actionLabel}</button>
    </div>
  );
}

function StatusPill({ status }: { status: StatusOcorrencia }) {
  const labels: Record<StatusOcorrencia, string> = {
    aberta: "Aberta",
    sem_previsao: "Sem previsão",
    fora_do_prazo: "Fora do prazo",
    fechada: "Fechada",
  };

  return <span className={`status-pill ${status}`}>{labels[status]}</span>;
}

function getCommunicationLabel(occurrence: Ocorrencia) {
  if (occurrence.comunicacaoStatus === "publicado" && occurrence.comunicacaoPublicadoEm) {
    return `Publicado em ${occurrence.comunicacaoPublicadoEm}`;
  }

  return communicationStatusLabels[occurrence.comunicacaoStatus];
}

const communicationStatusLabels: Record<StatusComunicacao, string> = {
  pendente: "Pendente na ASCOM",
  publicado: "Publicado",
  pedido_alteracao: "Pedido de alteração",
};

const noteStatusLabels: Record<StatusComunicacao, string> = {
  pendente: "Pendente",
  publicado: "Publicado",
  pedido_alteracao: "Pedido de alteração",
};

const pendingTypeLabels: Record<TipoPendencia, string> = {
  previsao: "Informar previsão",
  atualizacao: "Atualizar situação",
  prazo: "Posicionar prazo estourado",
  nota_esclarecimento: "Ajustar nota de esclarecimento",
};

const fieldActionLabels: Record<Exclude<FieldAction, "fechar">, string> = {
  previsao: "Informar previsão",
  alterar_previsao: "Alterar previsão",
};

function getTodayInputValue() {
  const today = new Date();
  const year = today.getFullYear();
  const month = `${today.getMonth() + 1}`.padStart(2, "0");
  const day = `${today.getDate()}`.padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const sourceLabels: Record<PendenciaOperacional["origem"], string> = {
  gerente: "Solicitado pelo gerente",
  gestao: "Solicitado pela gestão",
  comunicacao: "Solicitado pela comunicação",
};

function PendingResponseForm({
  title,
  placeholder,
  helpText,
  value,
  onCancel,
  onChange,
  onSubmit,
}: {
  title: string;
  placeholder: string;
  helpText: string;
  value: string;
  onCancel: () => void;
  onChange: (value: string) => void;
  onSubmit: () => void;
}) {
  return (
    <div className="field-action-form pending-response-form">
      <label>
        <span>{title}</span>
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
      </label>
      <p>{helpText}</p>
      <div className="field-action-actions">
        <button type="button" onClick={onCancel}>
          <X size={14} />
          Cancelar
        </button>
        <button type="button" disabled={!value.trim()} onClick={onSubmit}>
          <Check size={14} />
          Responder
        </button>
      </div>
    </div>
  );
}
