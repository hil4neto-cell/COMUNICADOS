import { Clock3, TriangleAlert } from "lucide-react";
import { useState } from "react";
import type { MensagemAscom, Ocorrencia, PrevisaoOcorrencia } from "../../types/domain";
import { OccurrenceList } from "../ocorrencias/OccurrenceList";

type FieldViewerMode = "campo" | "gerente" | "gestao" | "admin";

type FieldViewProps = {
  municipio: string;
  ocorrencias: Ocorrencia[];
  viewerMode?: FieldViewerMode;
  onChargeOccurrence?: (occurrence: Ocorrencia) => void;
  onCloseOccurrence: (id: number) => void;
  onResendCommunication: (id: number) => void;
  onResolvePending: (occurrenceId: number, pendingId: number) => void;
  onUpdateForecast: (id: number, forecast: PrevisaoOcorrencia, mode: "informar" | "alterar") => void;
  onSendAscomObservation: (id: number, origin: MensagemAscom["origem"], text: string) => void;
  onSubmitClarificationNote: (id: number, text: string) => void;
  onRespondPending: (occurrenceId: number, pendingId: number, response: string) => void;
};

type FilterType = "todas" | "sem_previsao" | "fora_do_prazo";

export function FieldView({
  municipio,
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
}: FieldViewProps) {
  const [filter, setFilter] = useState<FilterType>("todas");

  const abertas = ocorrencias.length;
  const semPrevisao = ocorrencias.filter((item) => item.status === "sem_previsao").length;
  const atrasadas = ocorrencias.filter((item) => item.status === "fora_do_prazo").length;

  const filteredOcorrencias = ocorrencias.filter((item) => {
    if (filter === "sem_previsao") return item.status === "sem_previsao";
    if (filter === "fora_do_prazo") return item.status === "fora_do_prazo";
    return true; // "todas"
  });

  const toggleFilter = (newFilter: FilterType) => {
    setFilter((prev) => (prev === newFilter ? "todas" : newFilter));
  };

  return (
    <>
      <header className="page-heading field-heading">
        <div>
          <h1>{municipio}</h1>
          <p>Ocorrências abertas para acompanhar, atualizar previsão ou fechar</p>
        </div>
      </header>

      <section className="kpi-row field-kpis" aria-label="Resumo do município">
        <article 
          className={`kpi-box ${filter === "todas" ? "active" : ""}`}
          onClick={() => setFilter("todas")}
          style={{ cursor: "pointer" }}
        >
          <span>Abertas</span>
          <div className="kpi-value">
            <TriangleAlert size={18} />
            <strong style={{ color: filter === "todas" ? "var(--primary)" : undefined }}>{abertas}</strong>
          </div>
        </article>
        <article 
          className={`kpi-box ${filter === "sem_previsao" ? "active" : ""}`}
          onClick={() => toggleFilter("sem_previsao")}
          style={{ cursor: "pointer" }}
        >
          <span>Sem previsão</span>
          <div className="kpi-value">
            <Clock3 size={18} />
            <strong style={{ color: filter === "sem_previsao" ? "var(--primary)" : undefined }}>{semPrevisao}</strong>
          </div>
        </article>
        <article 
          className={`kpi-box ${filter === "fora_do_prazo" ? "active" : ""}`}
          onClick={() => toggleFilter("fora_do_prazo")}
          style={{ cursor: "pointer" }}
        >
          <span>Atrasadas</span>
          <div className="kpi-value">
            <Clock3 size={18} />
            <strong style={{ color: filter === "fora_do_prazo" ? "var(--primary)" : undefined }}>{atrasadas}</strong>
          </div>
        </article>
      </section>

      <OccurrenceList
        ocorrencias={filteredOcorrencias}
        viewerMode={viewerMode}
        onChargeOccurrence={onChargeOccurrence}
        onCloseOccurrence={onCloseOccurrence}
        onResendCommunication={onResendCommunication}
        onResolvePending={onResolvePending}
        onUpdateForecast={onUpdateForecast}
        onSendAscomObservation={onSendAscomObservation}
        onSubmitClarificationNote={onSubmitClarificationNote}
        onRespondPending={onRespondPending}
      />
    </>
  );
}
