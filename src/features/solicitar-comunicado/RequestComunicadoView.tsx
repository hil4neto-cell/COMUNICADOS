import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { ArrowLeft, Check } from "lucide-react";
import type { NaturezaSolicitacao, TipoAreaAfetada } from "../../types/domain";
import {
  areaModeOptions,
  causeOptions,
  optionAllowedForSelection,
  requestSteps,
  requestTypes,
  situationOptions,
  timeOptions,
} from "./requestConfig";
import { RequestStepper } from "./RequestStepper";
import { buildPreviewText, createOccurrenceFromDraft } from "./textEngine";
import type { NewOccurrenceInput, RequestDraft, RequestStepId } from "./requestTypes";

const todayInputValue = getTodayDateInputValue();
const noEndForecastValue = "sem_previsao";

const initialDraft: RequestDraft = {
  nature: null,
  typeId: "",
  causeId: "",
  situationId: "",
  forecastMode: null,
  forecastDate: "",
  forecastTime: "",
  forecastEndTime: "",
  stoppedSystem: "",
  assetReference: "",
  areaType: "",
  areaText: "",
  affectedCitiesText: "",
  note: "",
};

type RequestComunicadoViewProps = {
  municipio: string;
  municipios: string[];
  onBack: () => void;
  onCreateOccurrence: (occurrence: NewOccurrenceInput) => void;
};

export function RequestComunicadoView({ municipio, municipios, onBack, onCreateOccurrence }: RequestComunicadoViewProps) {
  const [draft, setDraft] = useState<RequestDraft>(initialDraft);
  const [currentStep, setCurrentStep] = useState<RequestStepId>("natureza");
  const [localidade, setLocalidade] = useState(municipio);
  const flowSteps = useMemo(() => getFlowSteps(draft.nature), [draft.nature]);

  const currentStepIndex = flowSteps.findIndex((step) => step.id === currentStep);
  const completedSteps = flowSteps
    .slice(0, currentStepIndex)
    .map((step) => step.id)
    .filter((stepId) => isStepComplete(stepId, draft));

  const currentType = requestTypes.find((item) => item.id === draft.typeId);
  const currentCause = causeOptions.find((item) => item.id === draft.causeId);
  const currentSituation = situationOptions.find((item) => item.id === draft.situationId);

  const typeOptions = useMemo(
    () => requestTypes.filter((item) => item.nature === draft.nature),
    [draft.nature],
  );

  const availableCauses = useMemo(
    () => causeOptions.filter((item) => item.typeId === draft.typeId),
    [draft.typeId],
  );

  const availableSituations = useMemo(
    () => situationOptions.filter((item) => optionAllowedForSelection(item, draft.typeId, draft.causeId)),
    [draft.typeId, draft.causeId],
  );
  const availableAreaModeOptions = useMemo(() => getAvailableAreaModeOptions(draft.causeId), [draft.causeId]);

  const summaries: Partial<Record<RequestStepId, string>> = {
    natureza: draft.nature === "emergencial" ? "Emergencial" : draft.nature === "programada" ? "Programada" : "",
    tipo: currentType?.label,
    causa: currentCause ? getCauseSummary(currentCause.label, draft) : undefined,
    situacao: currentSituation?.label,
    previsao: getForecastSummary(draft),
    area: getAreaSummary(draft),
  };

  const previewText = buildPreviewText(localidade, draft);

  function selectNature(nature: NaturezaSolicitacao) {
    setDraft({ ...initialDraft, nature });
    goNextFrom("natureza");
  }

  function selectType(typeId: string) {
    setDraft((current) => ({
      ...current,
      typeId,
      causeId: "",
      situationId: "",
      forecastMode: null,
      forecastDate: "",
      forecastTime: "",
      forecastEndTime: "",
      stoppedSystem: "",
      assetReference: "",
      areaType: "",
      areaText: "",
      affectedCitiesText: "",
      note: "",
    }));
    goNextFrom("tipo");
  }

  function selectCause(causeId: string) {
    const asksStoppedSystem = requiresStoppedSystem(draft.typeId, causeId);
    const needsReference = requiresAssetReference(draft.typeId, causeId, "");

    setDraft((current) => ({
      ...current,
      causeId,
      situationId: "",
      forecastMode: null,
      forecastDate: "",
      forecastTime: "",
      forecastEndTime: "",
      stoppedSystem: "",
      assetReference: "",
      areaType: "",
      areaText: "",
      affectedCitiesText: "",
      note: "",
    }));

    if (!asksStoppedSystem && !needsReference) {
      goNextFrom("causa");
    }
  }

  function selectStoppedSystem(stoppedSystem: "poco" | "eta") {
    setDraft((current) => ({
      ...current,
      stoppedSystem,
      assetReference: "",
    }));

    if (stoppedSystem === "eta") {
      goNextFrom("causa");
    }
  }

  function selectSituation(situationId: string) {
    const selectedSituation = situationOptions.find((option) => option.id === situationId);
    const skipsForecast = selectedSituation?.forecastBehavior === "skip_sem_previsao";

    setDraft((current) => ({
      ...current,
      situationId,
      forecastMode: skipsForecast ? "sem_previsao" : null,
      forecastDate: "",
      forecastTime: "",
      forecastEndTime: "",
      areaType: "",
      areaText: "",
      affectedCitiesText: "",
      note: "",
    }));

    if (skipsForecast) {
      setCurrentStep("area");
      return;
    }

    goNextFrom("situacao");
  }

  function selectForecastMode(mode: "com_previsao" | "sem_previsao") {
    setDraft((current) => ({
      ...current,
      forecastMode: mode,
      forecastDate: mode === "sem_previsao" ? "" : normalizeForecastDate(current.forecastDate),
      forecastTime: mode === "sem_previsao" ? "" : current.forecastTime,
      forecastEndTime: mode === "sem_previsao" ? "" : current.forecastEndTime,
    }));

    if (mode === "sem_previsao") {
      goNextFrom("previsao");
    }
  }

  function updateForecastField(field: "forecastDate" | "forecastTime" | "forecastEndTime", value: string) {
    setDraft((current) => ({
      ...current,
      forecastMode: "com_previsao" as const,
      forecastDate: field === "forecastDate" ? normalizeForecastDate(value) : normalizeForecastDate(current.forecastDate),
      [field]: field === "forecastDate" ? normalizeForecastDate(value) : value,
    }));
  }

  function confirmForecast() {
    if (isStepComplete("previsao", draft)) {
      goNextFrom("previsao");
    }
  }

  function selectArea(areaType: TipoAreaAfetada) {
    setDraft((current) => ({
      ...current,
      areaType,
      areaText: "",
      affectedCitiesText: areaType === "mais_de_uma_cidade" ? current.affectedCitiesText : "",
    }));

    if (areaType === "toda_cidade") {
      goNextFrom("area");
    }
  }

  function updateAreaText(value: string) {
    setDraft((current) => ({ ...current, areaType: "bairros", areaText: value, affectedCitiesText: "" }));
  }

  function updateAffectedCitiesText(value: string) {
    setDraft((current) => ({ ...current, areaType: "mais_de_uma_cidade", affectedCitiesText: value, areaText: "" }));
  }

  function updateAssetReference(value: string) {
    setDraft((current) => ({
      ...current,
      assetReference: sanitizeAssetReference(current.typeId, current.causeId, current.stoppedSystem, value),
    }));
  }

  function confirmCauseDetails(value = draft.assetReference) {
    const next = { ...draft, assetReference: sanitizeAssetReference(draft.typeId, draft.causeId, draft.stoppedSystem, value) };
    if (isStepComplete("causa", next)) {
      goNextFrom("causa");
    }
  }

  function confirmAreaText() {
    if (isStepComplete("area", draft)) {
      goNextFrom("area");
    }
  }

  function goNextFrom(stepId: RequestStepId) {
    const stepIndex = flowSteps.findIndex((step) => step.id === stepId);
    const nextStep = flowSteps[stepIndex + 1];
    if (nextStep) setCurrentStep(nextStep.id);
  }

  function goToCompletedStep(stepId: RequestStepId) {
    setCurrentStep(stepId);
  }

  function submitRequest() {
    if (!flowSteps.every((step) => isStepComplete(step.id, draft))) {
      return;
    }

    onCreateOccurrence(createOccurrenceFromDraft(localidade, draft));
  }

  return (
    <>
      <header className="page-heading request-heading">
        <button className="back-button" type="button" onClick={onBack}>
          <ArrowLeft size={17} />
          {localidade}
        </button>
        <div>
          <h1>Solicitar Comunicado</h1>
          <p>Abra uma nova ocorrência comunicável. Uma pergunta por vez.</p>
        </div>

        <RequestStepper
          currentStep={currentStep}
          completedSteps={completedSteps}
          steps={flowSteps}
          summaries={summaries}
          onStepClick={goToCompletedStep}
        />
      </header>

      <section className="request-flow" aria-label="Formulário de solicitação">
        <article className="step-card active-step-card">
          {currentStep === "natureza" ? (
            <StepContent>
              <label className="locality-field">
                <span>Localidade</span>
                <select value={localidade} onChange={(event) => setLocalidade(event.target.value)}>
                  {municipios.map((cityName) => (
                    <option value={cityName} key={cityName}>{cityName}</option>
                  ))}
                </select>
              </label>

              <div className="choice-grid two">
                <ChoiceButton active={draft.nature === "emergencial"} onClick={() => selectNature("emergencial")}>Emergencial</ChoiceButton>
                <ChoiceButton active={draft.nature === "programada"} onClick={() => selectNature("programada")}>Programada</ChoiceButton>
              </div>
            </StepContent>
          ) : null}

          {currentStep === "tipo" ? (
            <StepContent>
              <div className="choice-grid">
                {typeOptions.map((option) => (
                  <ChoiceButton active={draft.typeId === option.id} onClick={() => selectType(option.id)} key={option.id}>{option.label}</ChoiceButton>
                ))}
              </div>
            </StepContent>
          ) : null}

          {currentStep === "causa" ? (
            <StepContent>
              <div className="choice-grid">
                {availableCauses.map((option) => (
                  <ChoiceButton active={draft.causeId === option.id} onClick={() => selectCause(option.id)} key={option.id}>{option.label}</ChoiceButton>
                ))}
              </div>
              {currentCause && requiresStoppedSystem(draft.typeId, draft.causeId) ? (
                <StoppedSystemQuestion activeSystem={draft.stoppedSystem} onSelect={selectStoppedSystem} />
              ) : null}
              {currentCause && requiresAssetReference(draft.typeId, draft.causeId, draft.stoppedSystem) ? (
                <AssetReferenceField
                  typeId={draft.typeId}
                  causeId={draft.causeId}
                  stoppedSystem={draft.stoppedSystem}
                  value={draft.assetReference}
                  onBlur={confirmCauseDetails}
                  onChange={updateAssetReference}
                  onSubmit={confirmCauseDetails}
                />
              ) : null}
              {currentCause ? <p className="derived-cause">Causa comunicável: {currentCause.publicCause}</p> : null}
            </StepContent>
          ) : null}

          {currentStep === "situacao" ? (
            <StepContent>
              <div className="choice-grid">
                {availableSituations.map((option) => (
                  <ChoiceButton active={draft.situationId === option.id} onClick={() => selectSituation(option.id)} key={option.id}>{option.label}</ChoiceButton>
                ))}
              </div>
            </StepContent>
          ) : null}

          {currentStep === "previsao" ? (
            <StepContent>
              {draft.nature === "programada" ? (
                <DateTimeFields draft={draft} mode="programada" onChange={updateForecastField} onSubmit={confirmForecast} />
              ) : (
                <>
                  <div className="choice-grid two">
                    <ChoiceButton active={draft.forecastMode === "com_previsao"} onClick={() => selectForecastMode("com_previsao")}>Tem previsão</ChoiceButton>
                    <ChoiceButton active={draft.forecastMode === "sem_previsao"} onClick={() => selectForecastMode("sem_previsao")}>Sem previsão</ChoiceButton>
                  </div>

                  {draft.forecastMode === "com_previsao" ? (
                    <DateTimeFields draft={draft} mode="emergencial" onChange={updateForecastField} onSubmit={confirmForecast} />
                  ) : null}
                </>
              )}
            </StepContent>
          ) : null}

          {currentStep === "area" ? (
            <StepContent>
              <textarea
                className="compact-textarea area-textarea"
                value={draft.areaText}
                disabled={draft.areaType === "toda_cidade" || draft.areaType === "mais_de_uma_cidade"}
                onBlur={confirmAreaText}
                onChange={(event) => updateAreaText(event.target.value)}
                placeholder={getAreaTextPlaceholder(draft.causeId)}
              />

              {availableAreaModeOptions.length > 0 ? (
                <div className="choice-grid two area-mode-grid">
                  {availableAreaModeOptions.map((option) => (
                    <ChoiceButton active={draft.areaType === option.id} onClick={() => selectArea(option.id as TipoAreaAfetada)} key={option.id}>{option.label}</ChoiceButton>
                  ))}
                </div>
              ) : null}

              {draft.areaType === "mais_de_uma_cidade" ? (
                <textarea
                  className="compact-textarea area-textarea"
                  value={draft.affectedCitiesText}
                  onBlur={confirmAreaText}
                  onChange={(event) => updateAffectedCitiesText(event.target.value)}
                  placeholder="Municípios e áreas atendidas. Ex.: Matões do Norte, parte de Miranda do Norte e parte de Cantanhede"
                />
              ) : null}
            </StepContent>
          ) : null}

          {currentStep === "previa" ? (
            <StepContent>
              <p className="preview-text">{previewText}</p>
              <textarea
                className="compact-textarea"
                value={draft.note}
                onChange={(event) => setDraft((current) => ({ ...current, note: event.target.value }))}
                placeholder="Observação interna para a comunicação (opcional)"
              />
              <button className="request-button final-create-button" type="button" onClick={submitRequest}>
                <Check size={17} />
                Criar ocorrência
              </button>
            </StepContent>
          ) : null}
        </article>
      </section>
    </>
  );
}

function DateTimeFields({
  draft,
  mode,
  onChange,
  onSubmit,
}: {
  draft: RequestDraft;
  mode: "emergencial" | "programada";
  onChange: (field: "forecastDate" | "forecastTime" | "forecastEndTime", value: string) => void;
  onSubmit: () => void;
}) {
  const programadaInvalida =
    mode === "programada" &&
    draft.forecastTime &&
    draft.forecastEndTime &&
    draft.forecastEndTime !== noEndForecastValue &&
    draft.forecastEndTime <= draft.forecastTime;
  const forecastDate = normalizeForecastDate(draft.forecastDate);
  const canSubmit =
    mode === "programada"
      ? Boolean(forecastDate && draft.forecastTime && draft.forecastEndTime && !programadaInvalida)
      : Boolean(forecastDate && draft.forecastTime);

  return (
    <div className={mode === "programada" ? "date-time-grid programada" : "date-time-grid"}>
      <ForecastDateField value={forecastDate} onChange={(value) => onChange("forecastDate", value)} />
      <label className="date-time-field">
        <span>{mode === "programada" ? "Início" : "Horário"}</span>
        <select value={draft.forecastTime} onChange={(event) => onChange("forecastTime", event.target.value)}>
          <option value="">Selecione</option>
          {timeOptions.map((option) => <option value={option.id} key={option.id}>{option.label}</option>)}
        </select>
      </label>
      {mode === "programada" ? (
        <label className="date-time-field">
          <span>Fim</span>
          <select value={draft.forecastEndTime} onChange={(event) => onChange("forecastEndTime", event.target.value)}>
            <option value="">Selecione</option>
            <option value={noEndForecastValue}>Sem previsão</option>
            {timeOptions.map((option) => <option value={option.id} key={option.id}>{option.label}</option>)}
          </select>
        </label>
      ) : null}
      {programadaInvalida ? <p className="field-warning">O horário final precisa ser depois do início.</p> : null}
      <button
        className="inline-confirm-button forecast-confirm-button"
        type="button"
        disabled={!canSubmit}
        aria-label="Confirmar previsão"
        onClick={onSubmit}
      >
        <Check size={15} />
      </button>
    </div>
  );
}

function ForecastDateField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const normalizedValue = normalizeForecastDate(value);
  const monthOptions = getForecastMonthOptions();
  const monthKey = getMonthKey(normalizedValue);
  const dayOptions = getForecastDayOptions(monthKey);
  const [, , selectedDay] = normalizedValue.split("-").map(Number);

  function updateMonth(nextMonthKey: string) {
    const firstAllowedDay = getFirstAllowedDay(nextMonthKey);
    onChange(buildDateFromMonthKey(nextMonthKey, firstAllowedDay));
  }

  function updateDay(nextDay: string) {
    onChange(buildDateFromMonthKey(monthKey, Number(nextDay)));
  }

  return (
    <div className="date-time-field forecast-date-field">
      <span>Data</span>
      <div className="forecast-date-selects">
        <select aria-label="Dia" value={String(selectedDay)} onChange={(event) => updateDay(event.target.value)}>
          {dayOptions.map((day) => (
            <option value={String(day)} key={day}>{String(day).padStart(2, "0")}</option>
          ))}
        </select>
        <select aria-label="Mês" value={monthKey} onChange={(event) => updateMonth(event.target.value)}>
          {monthOptions.map((option) => (
            <option value={option.value} key={option.value}>{option.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}

function AssetReferenceField({
  typeId,
  causeId,
  stoppedSystem,
  value,
  onBlur,
  onChange,
  onSubmit,
}: {
  typeId: string;
  causeId: string;
  stoppedSystem: RequestDraft["stoppedSystem"];
  value: string;
  onBlur: (value: string) => void;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
}) {
  const isWell = requiresWellReference(typeId, causeId, stoppedSystem);
  const canSubmit = Boolean(value.trim());

  return (
    <label className="locality-field cause-detail-field">
      <span>{isWell ? "Poço(s)" : "ETA"}</span>
      <div className="asset-reference-control">
        <input
          className="compact-input"
          inputMode={isWell ? "numeric" : "text"}
          pattern={isWell ? "[0-9, ]*" : undefined}
          value={value}
          onBlur={(event) => onBlur(event.currentTarget.value)}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              onSubmit(event.currentTarget.value);
            }
          }}
          placeholder={isWell ? "Ex.: 06 ou 11, 01" : "Nome ou identificação da ETA"}
        />
        <button
          className="asset-reference-submit"
          type="button"
          aria-label={isWell ? "Confirmar poço" : "Confirmar ETA"}
          disabled={!canSubmit}
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onSubmit(value)}
        >
          <Check size={15} />
        </button>
      </div>
    </label>
  );
}

function StoppedSystemQuestion({
  activeSystem,
  onSelect,
}: {
  activeSystem: RequestDraft["stoppedSystem"];
  onSelect: (stoppedSystem: "poco" | "eta") => void;
}) {
  return (
    <div className="stopped-system-question">
      <span>Qual sistema parou?</span>
      <div className="choice-grid two">
        <ChoiceButton active={activeSystem === "poco"} onClick={() => onSelect("poco")}>Poço</ChoiceButton>
        <ChoiceButton active={activeSystem === "eta"} onClick={() => onSelect("eta")}>ETA</ChoiceButton>
      </div>
    </div>
  );
}

function StepContent({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <div className="step-content">
      {title ? <h2>{title}</h2> : null}
      {children}
    </div>
  );
}

function ChoiceButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button className={active ? "choice-button active" : "choice-button"} type="button" onClick={onClick}>
      {children}
    </button>
  );
}

function isStepComplete(stepId: RequestStepId, draft: RequestDraft) {
  if (stepId === "natureza") return Boolean(draft.nature);
  if (stepId === "tipo") return Boolean(draft.typeId);
  if (stepId === "causa") {
    if (!draft.causeId) return false;
    if (requiresStoppedSystem(draft.typeId, draft.causeId) && !draft.stoppedSystem) return false;
    if (requiresAssetReference(draft.typeId, draft.causeId, draft.stoppedSystem)) return Boolean(draft.assetReference.trim());
    return true;
  }
  if (stepId === "situacao") return Boolean(draft.situationId);
  if (stepId === "previsao") {
    if (draft.nature === "programada") {
      return Boolean(
        isValidDate(draft.forecastDate) &&
        draft.forecastTime &&
        draft.forecastEndTime &&
        (draft.forecastEndTime === noEndForecastValue || draft.forecastEndTime > draft.forecastTime),
      );
    }
    if (draft.forecastMode === "com_previsao") return Boolean(isValidDate(draft.forecastDate) && draft.forecastTime);
    if (draft.forecastMode === "sem_previsao") return true;
    return false;
  }
  if (stepId === "area") {
    if (requiresLocalizedArea(draft.causeId)) return Boolean(draft.areaText.trim());
    if (draft.areaType === "toda_cidade") return true;
    if (draft.areaType === "mais_de_uma_cidade") return Boolean(draft.affectedCitiesText.trim());
    return Boolean(draft.areaText.trim());
  }
  return true;
}

function getForecastSummary(draft: RequestDraft) {
  if (draft.nature === "programada" && draft.forecastDate && draft.forecastTime && draft.forecastEndTime) {
    if (draft.forecastEndTime === noEndForecastValue) {
      return `${formatShortDate(draft.forecastDate)} ${draft.forecastTime} / sem previsão`;
    }

    return `${formatShortDate(draft.forecastDate)} ${draft.forecastTime}-${draft.forecastEndTime}`;
  }
  if (draft.forecastMode === "com_previsao" && draft.forecastDate && draft.forecastTime) {
    return `${formatShortDate(draft.forecastDate)} ${draft.forecastTime}`;
  }
  if (draft.forecastMode === "sem_previsao") return "Sem previsão";
  return "";
}

function getAreaSummary(draft: RequestDraft) {
  if (requiresLocalizedArea(draft.causeId)) return draft.areaText;
  if (draft.areaType === "toda_cidade") return "Toda a cidade";
  if (draft.areaType === "mais_de_uma_cidade") return draft.affectedCitiesText || "Mais de uma cidade";
  return draft.areaText;
}

function getAvailableAreaModeOptions(causeId: string) {
  if (requiresLocalizedArea(causeId)) return [];
  return areaModeOptions;
}

function getAreaTextPlaceholder(causeId: string) {
  if (requiresLocalizedArea(causeId)) {
    return "Rua, bairro ou trecho afetado. Ex.: Rua Principal, Centro";
  }

  return "Bairros ou localidades afetadas. Ex.: Centro, Matriz, Vila Nova";
}

function getCauseSummary(label: string, draft: RequestDraft) {
  const system = formatStoppedSystemSummary(draft);
  if (system) return `${label} / ${system}`;

  const reference = formatAssetReferenceSummary(draft);
  return reference ? `${label} / ${reference}` : label;
}

function formatAssetReferenceSummary(draft: RequestDraft) {
  if (!draft.assetReference.trim()) return "";
  if (requiresWellReference(draft.typeId, draft.causeId, draft.stoppedSystem)) return formatWellCodes(draft.assetReference);
  return "";
}

function formatStoppedSystemSummary(draft: RequestDraft) {
  if (draft.typeId !== "vazamento" || !draft.stoppedSystem) return "";
  if (draft.stoppedSystem === "eta") return "ETA";

  const reference = formatAssetReferenceSummary(draft);
  return reference ? `Poço ${reference}` : "Poço";
}

function sanitizeAssetReference(typeId: string, causeId: string, stoppedSystem: RequestDraft["stoppedSystem"], value: string) {
  if (requiresWellReference(typeId, causeId, stoppedSystem)) {
    return value
      .replace(/[^\d, ]/g, "")
      .replace(/\s+/g, " ")
      .replace(/\s*,\s*/g, ", ")
      .trimStart();
  }

  return value;
}

function requiresAssetReference(typeId: string, causeId: string, stoppedSystem: RequestDraft["stoppedSystem"]) {
  return requiresWellReference(typeId, causeId, stoppedSystem);
}

function requiresWellReference(typeId: string, causeId: string, stoppedSystem: RequestDraft["stoppedSystem"]) {
  return typeId === "poco_emergencial" || (typeId === "vazamento" && causeId !== "ramal" && stoppedSystem === "poco");
}

function formatWellCodes(value: string) {
  return parseWellNumbers(value)
    .map((number) => `P-${number.padStart(2, "0")}`)
    .join(" e ");
}

function parseWellNumbers(value: string) {
  return value.split(/[,\s]+/).map((item) => item.trim()).filter(Boolean);
}

function requiresLocalizedArea(causeId: string) {
  return causeId === "ramal";
}

function requiresStoppedSystem(typeId: string, causeId: string) {
  return typeId === "vazamento" && causeId !== "ramal";
}

function normalizeForecastDate(value: string) {
  const today = getTodayParts();
  const currentMonthKey = toMonthKey(today.year, today.month);
  const nextMonth = getNextMonth(today.year, today.month);
  const nextMonthKey = toMonthKey(nextMonth.year, nextMonth.month);

  if (!value) return todayInputValue;

  const [year, month, day] = value.split("-").map(Number);
  const monthKey = toMonthKey(year, month);

  if (monthKey === currentMonthKey) {
    return buildDateFromMonthKey(monthKey, Math.max(day || today.day, today.day));
  }

  if (monthKey === nextMonthKey) {
    return buildDateFromMonthKey(monthKey, day || 1);
  }

  return todayInputValue;
}

function getForecastMonthOptions() {
  const today = getTodayParts();
  const nextMonth = getNextMonth(today.year, today.month);

  return [
    { value: toMonthKey(today.year, today.month), label: getMonthLabel(today.month) },
    { value: toMonthKey(nextMonth.year, nextMonth.month), label: getMonthLabel(nextMonth.month) },
  ];
}

function getForecastDayOptions(monthKey: string) {
  const [, month] = monthKey.split("-").map(Number);
  const [year] = monthKey.split("-").map(Number);
  const start = getFirstAllowedDay(monthKey);
  const end = getDaysInMonth(year, month);
  const days: number[] = [];

  for (let day = start; day <= end; day += 1) {
    days.push(day);
  }

  return days;
}

function getFirstAllowedDay(monthKey: string) {
  const today = getTodayParts();
  return monthKey === toMonthKey(today.year, today.month) ? today.day : 1;
}

function buildDateFromMonthKey(monthKey: string, day: number) {
  const [year, month] = monthKey.split("-").map(Number);
  const minDay = getFirstAllowedDay(monthKey);
  const maxDay = getDaysInMonth(year, month);
  const safeDay = Math.min(Math.max(day, minDay), maxDay);

  return `${year}-${String(month).padStart(2, "0")}-${String(safeDay).padStart(2, "0")}`;
}

function getMonthKey(value: string) {
  const [year, month] = normalizeForecastDate(value).split("-").map(Number);
  return toMonthKey(year, month);
}

function toMonthKey(year: number, month: number) {
  return `${year}-${String(month).padStart(2, "0")}`;
}

function getNextMonth(year: number, month: number) {
  if (month === 12) return { year: year + 1, month: 1 };
  return { year, month: month + 1 };
}

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate();
}

function getMonthLabel(month: number) {
  const labels = [
    "Janeiro",
    "Fevereiro",
    "Março",
    "Abril",
    "Maio",
    "Junho",
    "Julho",
    "Agosto",
    "Setembro",
    "Outubro",
    "Novembro",
    "Dezembro",
  ];

  return labels[month - 1] || "";
}

function getTodayParts() {
  const [year, month, day] = todayInputValue.split("-").map(Number);
  return { year, month, day };
}

function formatShortDate(value: string) {
  const [, month, day] = value.split("-");
  if (!month || !day) return value;
  return `${day}/${month}`;
}

function getTodayDateInputValue() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function isValidDate(value: string) {
  return Boolean(value && value === normalizeForecastDate(value));
}

function getFlowSteps(nature: NaturezaSolicitacao | null) {
  if (nature === "programada") {
    return requestSteps.filter((step) => step.id !== "situacao");
  }

  return requestSteps;
}
