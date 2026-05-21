import type { CauseOption, RequestOption, RequestStepId, RequestTypeOption, SituationOption } from "./requestTypes";

export const requestSteps: { id: RequestStepId; label: string }[] = [
  { id: "natureza", label: "Natureza" },
  { id: "tipo", label: "Tipo" },
  { id: "causa", label: "Causa" },
  { id: "situacao", label: "Situação" },
  { id: "previsao", label: "Previsão" },
  { id: "area", label: "Área" },
  { id: "previa", label: "Prévia" },
];

export const requestTypes: RequestTypeOption[] = [
  { id: "poco_emergencial", label: "Poço", nature: "emergencial" },
  { id: "eta_emergencial", label: "ETA", nature: "emergencial" },
  { id: "vazamento", label: "Rompimento/vazamento", nature: "emergencial" },
  { id: "energia", label: "Falta de energia", nature: "emergencial" },
  { id: "furto", label: "Furto/vandalismo", nature: "emergencial" },
  { id: "outra_emergencia", label: "Outra emergência", nature: "emergencial" },
  { id: "poco_programada", label: "Poço", nature: "programada" },
  { id: "eta_programada", label: "ETA", nature: "programada" },
  { id: "rede_adutora_programada", label: "Rede/adutora", nature: "programada" },
  { id: "reservatorio_programada", label: "Reservatório", nature: "programada" },
  { id: "obra_interligacao", label: "Interligação/obra", nature: "programada" },
  { id: "limpeza_desinfeccao", label: "Limpeza/desinfecção", nature: "programada" },
  { id: "outra_programada", label: "Outra programada", nature: "programada" },
];

export const causeOptions: CauseOption[] = [
  { id: "falha_cmb", typeId: "poco_emergencial", label: "Falha no CMB", publicCause: "manutenção no conjunto motobomba", contextLabel: "Poço" },
  { id: "quadro_comando_poco", typeId: "poco_emergencial", label: "Quadro de comando", publicCause: "falha elétrica no sistema de bombeamento", contextLabel: "Poço" },
  { id: "nivel_baixo_poco", typeId: "poco_emergencial", label: "Nível baixo", publicCause: "redução temporária da vazão do poço", contextLabel: "Poço" },
  { id: "poco_nao_identificado", typeId: "poco_emergencial", label: "Ainda não identificado", publicCause: "causa ainda em diagnóstico técnico", contextLabel: "Poço" },

  { id: "captacao_eta", typeId: "eta_emergencial", label: "Captação", publicCause: "manutenção no sistema de captação", contextLabel: "ETA" },
  { id: "cmb_eta", typeId: "eta_emergencial", label: "Falha no CMB", publicCause: "falha no conjunto motobomba", contextLabel: "ETA" },
  { id: "filtros_eta", typeId: "eta_emergencial", label: "Filtros", publicCause: "manutenção operacional na estação de tratamento", contextLabel: "ETA" },
  { id: "produto_quimico_eta", typeId: "eta_emergencial", label: "Dosador/produto químico", publicCause: "manutenção corretiva no tratamento químico", contextLabel: "ETA" },
  { id: "eletrica_eta", typeId: "eta_emergencial", label: "Sistema elétrico", publicCause: "falha elétrica na estação de tratamento", contextLabel: "ETA" },
  { id: "eta_nao_identificado", typeId: "eta_emergencial", label: "Ainda não identificado", publicCause: "causa ainda em diagnóstico técnico", contextLabel: "ETA" },

  { id: "adutora", typeId: "vazamento", label: "Adutora", publicCause: "vazamento na adutora", contextLabel: "Adutora" },
  { id: "rede_distribuicao", typeId: "vazamento", label: "Rede de distribuição", publicCause: "vazamento em rede de distribuição", contextLabel: "Rede de distribuição" },
  { id: "ramal", typeId: "vazamento", label: "Ramal/ligação", publicCause: "vazamento em ramal predial", contextLabel: "Ramal" },
  { id: "registro_valvula", typeId: "vazamento", label: "Registro/válvula", publicCause: "manutenção em registro de manobra", contextLabel: "Registro/válvula" },
  { id: "precisa_ser_localizado", typeId: "vazamento", label: "Precisa ser localizado", publicCause: "vazamento que precisa ser localizado", contextLabel: "Rede" },

  { id: "concessionaria", typeId: "energia", label: "Concessionária elétrica", publicCause: "falta de energia", contextLabel: "Energia elétrica" },
  { id: "entrada_energia", typeId: "energia", label: "Entrada de energia", publicCause: "falha elétrica na entrada de energia da unidade", contextLabel: "Energia elétrica" },
  { id: "transformador", typeId: "energia", label: "Transformador", publicCause: "falha elétrica em transformador", contextLabel: "Energia elétrica" },
  { id: "quadro_comando_energia", typeId: "energia", label: "Quadro de comando", publicCause: "falha elétrica no quadro de comando", contextLabel: "Energia elétrica" },

  { id: "cabos", typeId: "furto", label: "Cabos elétricos", publicCause: "furto de cabos elétricos", contextLabel: "Unidade operacional" },
  { id: "equipamento_furto", typeId: "furto", label: "Bomba/equipamento", publicCause: "furto e vandalismo em equipamentos", contextLabel: "Unidade operacional" },
  { id: "estrutura_furto", typeId: "furto", label: "Estrutura física", publicCause: "ato de vandalismo em unidade operacional", contextLabel: "Unidade operacional" },

  { id: "outra_emergencia_detalhe", typeId: "outra_emergencia", label: "Detalhar na observação", publicCause: "ocorrência operacional em avaliação", contextLabel: "Ocorrência" },

  { id: "poco_preventiva", typeId: "poco_programada", label: "Manutenção preventiva", publicCause: "manutenção preventiva eletromecânica", contextLabel: "Poço" },
  { id: "poco_limpeza", typeId: "poco_programada", label: "Limpeza/desinfecção", publicCause: "limpeza e desinfecção", contextLabel: "Poço" },
  { id: "eta_lavagem", typeId: "eta_programada", label: "Lavagem de filtros", publicCause: "manutenção operacional programada na estação de tratamento", contextLabel: "ETA" },
  { id: "eta_preventiva", typeId: "eta_programada", label: "Manutenção preventiva", publicCause: "manutenção preventiva na estação de tratamento", contextLabel: "ETA" },
  { id: "interligacao_rede", typeId: "rede_adutora_programada", label: "Interligação de rede", publicCause: "obra de interligação de redes", contextLabel: "Rede/adutora" },
  { id: "reparo_programado", typeId: "rede_adutora_programada", label: "Reparo programado", publicCause: "manutenção programada na rede de distribuição", contextLabel: "Rede/adutora" },
  { id: "reservatorio_limpeza", typeId: "reservatorio_programada", label: "Limpeza/desinfecção", publicCause: "limpeza e desinfecção de reservatório", contextLabel: "Reservatório" },
  { id: "obra_melhoria", typeId: "obra_interligacao", label: "Obra/melhoria", publicCause: "obra de melhoria no sistema de abastecimento", contextLabel: "Obra" },
  { id: "limpeza_geral", typeId: "limpeza_desinfeccao", label: "Limpeza e desinfecção", publicCause: "limpeza e desinfecção", contextLabel: "Unidade operacional" },
  { id: "outra_programada_detalhe", typeId: "outra_programada", label: "Detalhar na observação", publicCause: "manutenção programada", contextLabel: "Ocorrência programada" },
];

const unknownCauseIds = ["poco_nao_identificado", "eta_nao_identificado", "precisa_ser_localizado", "outra_emergencia_detalhe"];
const electricRepairCauseIds = ["entrada_energia", "transformador", "quadro_comando_energia", "eletrica_eta", "quadro_comando_poco"];
const diagnosisTypeIds = ["poco_emergencial", "eta_emergencial", "vazamento", "outra_emergencia"];
const repairTypeIds = ["poco_emergencial", "eta_emergencial", "vazamento"];

export const situationOptions: SituationOption[] = [
  { id: "deslocamento_diagnostico", label: "Equipe se deslocando para diagnóstico", allowedTypeIds: diagnosisTypeIds, forecastBehavior: "skip_sem_previsao" },
  { id: "local_diagnostico", label: "Equipe no local realizando diagnóstico", allowedTypeIds: diagnosisTypeIds, forecastBehavior: "skip_sem_previsao" },
  { id: "deslocamento_reparo", label: "Equipe se deslocando para reparo", allowedTypeIds: repairTypeIds, blockedCauseIds: [...unknownCauseIds, ...electricRepairCauseIds] },
  { id: "local_reparo", label: "Equipe no local realizando reparo", allowedTypeIds: repairTypeIds, blockedCauseIds: [...unknownCauseIds, ...electricRepairCauseIds] },
  { id: "aguardando_peca", label: "Aguardando peça/equipamento", allowedTypeIds: ["poco_emergencial", "eta_emergencial", "energia"], blockedCauseIds: [...unknownCauseIds, "concessionaria"], forecastBehavior: "skip_sem_previsao" },
  { id: "aguardando_reposicao_furto", label: "Aguardando reposição de material/equipamento", allowedTypeIds: ["furto"], blockedCauseIds: unknownCauseIds },
  { id: "aguardando_terceiro", label: "Aguardando terceiro", allowedTypeIds: ["poco_emergencial", "eta_emergencial", "vazamento", "furto"], blockedCauseIds: unknownCauseIds, forecastBehavior: "skip_sem_previsao" },
  { id: "aguardando_concessionaria", label: "Aguardando concessionária de energia", allowedCauseIds: ["concessionaria"], forecastBehavior: "skip_sem_previsao" },
  { id: "deslocamento_reparo_eletrico", label: "Equipe se deslocando para reparo elétrico", allowedCauseIds: electricRepairCauseIds },
  { id: "local_reparo_eletrico", label: "Equipe no local realizando reparo elétrico", allowedCauseIds: electricRepairCauseIds },
  { id: "dano_levantamento", label: "Equipe avaliando danos", allowedTypeIds: ["furto"], forecastBehavior: "skip_sem_previsao" },
  { id: "reposicao_material", label: "Reposição de material em andamento", allowedTypeIds: ["furto"], blockedCauseIds: unknownCauseIds },
];

export const timeOptions = buildTimeOptions();

export const areaModeOptions: RequestOption[] = [
  { id: "toda_cidade", label: "Toda a cidade" },
  { id: "mais_de_uma_cidade", label: "Mais de uma cidade" },
];

export function optionAllowedForSelection(option: SituationOption, typeId: string, causeId: string) {
  if (option.allowedTypeIds && !option.allowedTypeIds.includes(typeId)) return false;
  if (option.allowedCauseIds && !option.allowedCauseIds.includes(causeId)) return false;
  if (option.blockedCauseIds?.includes(causeId)) return false;
  return true;
}

function buildTimeOptions() {
  const options: RequestOption[] = [];

  for (let hour = 6; hour <= 22; hour += 1) {
    for (const minute of [0, 30]) {
      if (hour === 22 && minute === 30) continue;
      const value = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      options.push({ id: value, label: value });
    }
  }

  return options;
}

