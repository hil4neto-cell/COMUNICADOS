import type { ModoPrevisao, NaturezaSolicitacao, Ocorrencia, TipoAreaAfetada } from "../../types/domain";

export type RequestStepId = "natureza" | "tipo" | "causa" | "situacao" | "previsao" | "area" | "previa";

export type RequestOption = {
  id: string;
  label: string;
};

export type RequestTypeOption = RequestOption & {
  nature: NaturezaSolicitacao;
};

export type CauseOption = RequestOption & {
  typeId: string;
  publicCause: string;
  contextLabel: string;
};

export type SituationOption = RequestOption & {
  allowedTypeIds?: string[];
  allowedCauseIds?: string[];
  blockedCauseIds?: string[];
  forecastBehavior?: "ask" | "skip_sem_previsao";
};

export type RequestDraft = {
  nature: NaturezaSolicitacao | null;
  typeId: string;
  causeId: string;
  situationId: string;
  forecastMode: ModoPrevisao | null;
  forecastDate: string;
  forecastTime: string;
  forecastEndTime: string;
  stoppedSystem: "" | "poco" | "eta";
  assetReference: string;
  areaType: TipoAreaAfetada | "";
  areaText: string;
  affectedCitiesText: string;
  note: string;
};

export type NewOccurrenceInput = Omit<Ocorrencia, "id" | "regionalId" | "comunicacaoPublicadoEm" | "mensagensAscom" | "pendencias" | "notasEsclarecimento">;
