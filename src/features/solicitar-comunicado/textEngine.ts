import type { Ocorrencia } from "../../types/domain";
import { causeOptions, requestTypes, situationOptions } from "./requestConfig";
import type { PrevisaoOcorrencia } from "../../types/domain";
import type { NewOccurrenceInput, RequestDraft } from "./requestTypes";

const publicCauseText: Record<string, string> = {
  falha_cmb: "manutenção no conjunto motobomba",
  quadro_comando_poco: "falha elétrica no sistema de bombeamento",
  nivel_baixo_poco: "redução temporária da vazão do poço",
  poco_nao_identificado: "causa ainda em diagnóstico técnico",
  captacao_eta: "manutenção no sistema de captação",
  cmb_eta: "falha no conjunto motobomba",
  filtros_eta: "manutenção operacional na estação de tratamento",
  produto_quimico_eta: "manutenção corretiva no tratamento químico",
  eletrica_eta: "falha elétrica na estação de tratamento",
  eta_nao_identificado: "causa ainda em diagnóstico técnico",
  adutora: "vazamento na adutora",
  rede_distribuicao: "vazamento em rede de distribuição",
  ramal: "vazamento em ramal predial",
  registro_valvula: "manutenção em registro de manobra",
  precisa_ser_localizado: "vazamento que precisa ser localizado",
  concessionaria: "falta de energia",
  entrada_energia: "falha elétrica na entrada de energia da unidade",
  transformador: "falha elétrica em transformador",
  quadro_comando_energia: "falha elétrica no quadro de comando",
  cabos: "furto de cabos elétricos",
  equipamento_furto: "furto e vandalismo em equipamentos",
  estrutura_furto: "ato de vandalismo em unidade operacional",
  diagnostico_parada: "causa ainda em diagnóstico técnico",
  diagnostico_reducao: "redução ou intermitência ainda em diagnóstico técnico",
  diagnostico_reclamacoes: "reclamações em verificação técnica",
  outra_emergencia_detalhe: "ocorrência operacional em avaliação",
  poco_preventiva: "manutenção preventiva eletromecânica",
  poco_limpeza: "limpeza e desinfecção",
  eta_lavagem: "manutenção operacional programada na estação de tratamento",
  eta_preventiva: "manutenção preventiva na estação de tratamento",
  interligacao_rede: "obra de interligação de redes",
  reparo_programado: "manutenção programada na rede de distribuição",
  reservatorio_limpeza: "limpeza e desinfecção de reservatório",
  obra_melhoria: "obra de melhoria no sistema de abastecimento",
  limpeza_geral: "limpeza e desinfecção",
  outra_programada_detalhe: "manutenção programada",
};

export function buildPreviewText(municipio: string, draft: RequestDraft) {
  const type = requestTypes.find((item) => item.id === draft.typeId);
  const cause = causeOptions.find((item) => item.id === draft.causeId);
  const situation = situationOptions.find((item) => item.id === draft.situationId);
  const area = getAreaLabel(draft);

  if (!draft.nature || !type || !cause || (draft.nature !== "programada" && !situation) || !area || isMissingStoppedSystem(draft) || isMissingAssetReference(draft)) {
    return "";
  }

  const causeText = getPublicCause(draft.causeId, cause.publicCause);
  const systemText = getSystemText(municipio, draft);
  const intro = buildIntro(draft, systemText, causeText);
  const situationSentence = draft.nature === "programada" ? "" : buildSituationSentence(draft);
  const forecastSentence = buildForecastSentence(draft);

  return [intro, situationSentence, forecastSentence].filter(Boolean).join(" ") + `\nÁrea afetada: ${area}.`;
}

export function createOccurrenceFromDraft(municipio: string, draft: RequestDraft): NewOccurrenceInput {
  const type = requestTypes.find((item) => item.id === draft.typeId);
  const cause = causeOptions.find((item) => item.id === draft.causeId);
  const situation = situationOptions.find((item) => item.id === draft.situationId);
  const area = getAreaLabel(draft) || "Área a confirmar";
  const textoComunicado = buildPreviewText(municipio, draft);

  const status: Ocorrencia["status"] = draft.forecastMode === "sem_previsao" || draft.forecastEndTime === "sem_previsao" ? "sem_previsao" : "aberta";
  const titlePrefix = draft.nature === "programada" ? "Programada" : "Ocorrência";

  return {
    municipio,
    titulo: `${titlePrefix}: ${type?.label || "nova ocorrência"}`,
    contexto: cause?.contextLabel || type?.label || "Ocorrência",
    causaPublica: getPublicCause(draft.causeId, cause?.publicCause || "ocorrência operacional em avaliação"),
    situacao: situation?.label || "Programada",
    previsao: getForecastLabel(draft),
    previsaoDetalhada: getForecastDetails(draft),
    area,
    status,
    comunicacaoStatus: "pendente",
    textoComunicado,
    observacaoInterna: draft.note.trim() || undefined,
  };
}

export function getForecastLabel(draft: RequestDraft) {
  return getForecastDetails(draft).texto;
}

export function getForecastDetails(draft: RequestDraft): PrevisaoOcorrencia {
  if (draft.nature === "programada") {
    return {
      modo: draft.forecastEndTime === "sem_previsao" ? "sem_previsao" : "com_previsao",
      data: draft.forecastDate || undefined,
      horario: draft.forecastTime || undefined,
      horarioFim: draft.forecastEndTime && draft.forecastEndTime !== "sem_previsao" ? draft.forecastEndTime : undefined,
      motivoSemPrevisao: draft.forecastEndTime === "sem_previsao" ? "Sem previsão de fim da intervenção programada." : undefined,
      texto: formatProgrammedWindow(draft),
    };
  }

  if (draft.forecastMode === "com_previsao") {
    return {
      modo: "com_previsao",
      data: draft.forecastDate || undefined,
      horario: draft.forecastTime || undefined,
      texto: formatForecastDateTime(draft),
    };
  }

  return {
    modo: "sem_previsao",
    motivoSemPrevisao: "Sem previsão definida.",
    texto: "Sem previsão definida",
  };
}

export function buildForecastDetails(input: {
  modo: "com_previsao" | "sem_previsao";
  data?: string;
  horario?: string;
  horarioFim?: string;
  motivoSemPrevisao?: string;
}): PrevisaoOcorrencia {
  if (input.modo === "com_previsao") {
    const texto = input.horario
      ? `${formatPublicTime(input.horario)} ${input.data ? formatPublicDatePhrase(input.data) : ""}`.trim()
      : "Previsão a confirmar";

    return {
      modo: "com_previsao",
      data: input.data,
      horario: input.horario,
      horarioFim: input.horarioFim,
      texto,
    };
  }

  return {
    modo: "sem_previsao",
    motivoSemPrevisao: input.motivoSemPrevisao?.trim() || "Sem previsão definida.",
    texto: "Sem previsão definida",
  };
}

function buildIntro(draft: RequestDraft, systemText: string, causeText: string) {
  const eventLabel = getEventLabel(draft);
  const connector = draft.areaType === "mais_de_uma_cidade" ? "no" : "do";
  const reasonConnector = draft.causeId === "concessionaria" ? "em decorrência de" : "devido a";

  if (draft.typeId === "eta_emergencial") {
    return `A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa a ${eventLabel} ${connector} ${systemText}, para ${getEtaServiceText(draft.causeId)}.`;
  }

  if (draft.typeId === "poco_emergencial" && draft.assetReference.trim()) {
    return `A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa a ${eventLabel} ${connector} ${systemText}, ${reasonConnector} ${causeText} ${formatWellCauseSuffix(draft.assetReference)}.`;
  }

  if (draft.typeId === "vazamento" && draft.stoppedSystem === "poco") {
    return `A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa a ${eventLabel} ${formatWellSubject(draft.assetReference)} do ${systemText}, ${reasonConnector} ${causeText}.`;
  }

  if (draft.typeId === "vazamento" && draft.stoppedSystem === "eta") {
    return `A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa a ${eventLabel} da Estação de Tratamento de Água (ETA) do ${systemText}, ${reasonConnector} ${causeText}.`;
  }

  if (requiresLocalizedArea(draft.causeId)) {
    return `A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa a ${eventLabel} em ${systemText}, ${reasonConnector} ${causeText}.`;
  }

  if (draft.nature === "programada") {
    return `A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa a ${eventLabel} ${connector} ${systemText}, ${reasonConnector} ${causeText}.`;
  }

  return `A Companhia de Saneamento Ambiental do Maranhão (CAEMA) informa a ${eventLabel} ${connector} ${systemText}, ${reasonConnector} ${causeText}.`;
}

function getEventLabel(draft: RequestDraft) {
  if (draft.nature === "programada") return "parada programada";
  if (requiresLocalizedArea(draft.causeId)) return "interrupção localizada no abastecimento";
  if (draft.causeId === "diagnostico_reducao") return "redução no abastecimento";
  if (draft.causeId === "concessionaria") return "parada";
  return "parada emergencial";
}

function getSystemText(municipio: string, draft: RequestDraft) {
  if (requiresLocalizedArea(draft.causeId)) {
    return municipio;
  }

  if (draft.areaType === "mais_de_uma_cidade" && draft.affectedCitiesText.trim()) {
    return `Sistema de Abastecimento de Água que atende os municípios de ${draft.affectedCitiesText.trim()}`;
  }

  return `Sistema de Abastecimento de Água de ${municipio}`;
}

function buildSituationSentence(draft: RequestDraft) {
  if (shouldSuppressSituationSentence(draft)) return "";

  const sentences: Record<string, string> = {
    deslocamento_diagnostico: "Uma equipe operacional foi destacada para avaliação da ocorrência.",
    local_diagnostico: "Equipe operacional atua no diagnóstico e na adoção das medidas necessárias.",
    deslocamento_reparo: buildWorkSentence(draft, "deslocamento"),
    local_reparo: buildWorkSentence(draft, "local"),
    deslocamento_reparo_eletrico: "Uma equipe operacional foi destacada para execução dos reparos elétricos.",
    local_reparo_eletrico: "Equipe operacional atua nos reparos elétricos necessários.",
    equipe_deslocamento: "Uma equipe operacional foi destacada para atendimento.",
    equipe_local: "Equipes operacionais já se encontram no local realizando o atendimento necessário.",
    diagnostico_andamento: "Equipe atua no diagnóstico e na adoção das medidas necessárias.",
    reparo_andamento: "Equipes operacionais trabalham para restabelecer o funcionamento.",
    aguardando_peca: "Equipes operacionais aguardam peça ou equipamento necessário para continuidade do atendimento.",
    aguardando_reposicao_furto: "Equipes operacionais atuam para reposição dos materiais e equipamentos necessários.",
    aguardando_terceiro: "Equipes operacionais foram destacadas.",
    aguardando_concessionaria: "Equipes operacionais acompanham a ocorrência junto à concessionária.",
    energia_interna_verificacao: "Equipe atua na verificação elétrica e na adoção das medidas necessárias.",
    dano_levantamento: "Equipe operacional atua na avaliação dos danos e na adoção das medidas necessárias.",
    reposicao_material: "Equipes operacionais trabalham na reposição dos materiais necessários.",
    agendada: "A programação está agendada pelas equipes operacionais.",
    confirmada: "A programação foi confirmada pelas equipes operacionais.",
  };

  return sentences[draft.situationId] || "Equipes operacionais atuam na adoção das medidas necessárias.";
}

function shouldSuppressSituationSentence(draft: RequestDraft) {
  const replacementSituationIds = ["aguardando_peca", "reposicao_material", "aguardando_reposicao_furto"];

  return draft.forecastMode === "sem_previsao" && replacementSituationIds.includes(draft.situationId);
}

function buildWorkSentence(draft: RequestDraft, stage: "deslocamento" | "local") {
  if (draft.typeId === "eta_emergencial") {
    if (stage === "deslocamento") {
      return "Equipes operacionais foram destacadas para a execução dos reparos.";
    }

    return "Equipes operacionais já se encontram no local realizando os reparos necessários.";
  }

  const work = getWorkWording(draft.causeId);

  if (stage === "deslocamento") {
    return `Uma equipe operacional foi destacada para ${work.dispatch}.`;
  }

  return `Equipes operacionais já se encontram no local ${work.local}.`;
}

function getWorkWording(causeId: string) {
  const maintenanceCauseIds = ["falha_cmb", "captacao_eta", "cmb_eta", "filtros_eta", "produto_quimico_eta", "registro_valvula"];

  if (maintenanceCauseIds.includes(causeId)) {
    return {
      dispatch: "realização da manutenção",
      local: "realizando a manutenção necessária",
    };
  }

  if (causeId === "nivel_baixo_poco") {
    return {
      dispatch: "adoção das medidas operacionais necessárias",
      local: "adotando as medidas operacionais necessárias",
    };
  }

  return {
    dispatch: "execução dos reparos",
    local: "realizando os reparos necessários",
  };
}

function buildForecastSentence(draft: RequestDraft) {
  if (draft.nature === "programada") {
    if (draft.forecastEndTime === "sem_previsao") {
      return `A intervenção operacional ocorrerá ${formatPublicDatePhrase(draft.forecastDate)}, a partir das ${formatPublicTime(draft.forecastTime)}. O abastecimento será retomado gradativamente após a finalização dos serviços.`;
    }

    return `A intervenção operacional ocorrerá ${formatPublicDatePhrase(draft.forecastDate)}, das ${formatPublicTime(draft.forecastTime)} às ${formatPublicTime(draft.forecastEndTime)}. O abastecimento será retomado gradativamente a partir das ${formatPublicTime(draft.forecastEndTime)}.`;
  }

  if (draft.forecastMode === "com_previsao") {
    return `O abastecimento será retomado gradativamente a partir das ${formatPublicTime(draft.forecastTime)} ${formatPublicDatePhrase(draft.forecastDate)}.`;
  }

  return getNoForecastSentence(draft);
}

function getAreaLabel(draft: RequestDraft) {
  if (requiresLocalizedArea(draft.causeId)) {
    return draft.areaText.trim();
  }

  if (draft.areaType === "toda_cidade") {
    return "toda a cidade";
  }

  if (draft.areaType === "mais_de_uma_cidade") {
    return draft.affectedCitiesText.trim();
  }

  return draft.areaText.trim();
}

function formatForecastDateTime(draft: RequestDraft) {
  if (!draft.forecastDate || !draft.forecastTime) return "[informar data e horário]";
  return `${formatPublicTime(draft.forecastTime)} ${formatPublicDatePhrase(draft.forecastDate)}`;
}

function formatProgrammedWindow(draft: RequestDraft) {
  if (!draft.forecastDate || !draft.forecastTime || !draft.forecastEndTime) return "[informar data e horário]";
  if (draft.forecastEndTime === "sem_previsao") return `${formatPublicDatePhrase(draft.forecastDate)}, a partir das ${formatPublicTime(draft.forecastTime)}, sem previsão de fim`;
  return `${formatPublicDatePhrase(draft.forecastDate)}, das ${formatPublicTime(draft.forecastTime)} às ${formatPublicTime(draft.forecastEndTime)}`;
}

function formatPublicTime(value: string) {
  const [hour, minute] = value.split(":");
  if (!hour || minute === undefined) return value;
  if (minute === "00") return `${Number(hour)}h`;
  return `${Number(hour)}h${minute}`;
}

function formatPublicDatePhrase(value: string) {
  const date = new Date(`${value}T12:00:00`);
  if (Number.isNaN(date.getTime())) return "[informar data]";

  const day = date.getDate();
  const month = date.getMonth() + 1;
  const weekday = date.getDay();
  const labels = [
    "deste domingo",
    "desta segunda-feira",
    "desta terça-feira",
    "desta quarta-feira",
    "desta quinta-feira",
    "desta sexta-feira",
    "deste sábado",
  ];

  return `${labels[weekday]} (${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")})`;
}

function getNoForecastSentence(draft: RequestDraft) {
  if (draft.causeId === "concessionaria" || draft.situationId === "aguardando_concessionaria") {
    return "O abastecimento será retomado gradativamente após o retorno da energia elétrica.";
  }

  if (["cabos", "equipamento_furto"].includes(draft.causeId) || ["reposicao_material", "aguardando_reposicao_furto"].includes(draft.situationId)) {
    return "O abastecimento será retomado gradativamente após a reposição dos materiais e equipamentos necessários.";
  }

  if (draft.situationId === "aguardando_peca") {
    return "O abastecimento será retomado gradativamente após a reposição dos componentes necessários.";
  }

  return "O abastecimento será retomado gradativamente após a finalização dos serviços.";
}

function getPublicCause(causeId: string, fallback: string) {
  return publicCauseText[causeId] || fallback;
}

function getEtaServiceText(causeId: string) {
  const services: Record<string, string> = {
    captacao_eta: "execução de serviços de manutenção na captação da Estação de Tratamento de Água (ETA)",
    cmb_eta: "execução de serviços de manutenção no conjunto motobomba da Estação de Tratamento de Água (ETA)",
    filtros_eta: "execução de serviços de manutenção nos filtros da Estação de Tratamento de Água (ETA)",
    produto_quimico_eta: "execução de serviços de manutenção no sistema de dosagem da Estação de Tratamento de Água (ETA)",
    eletrica_eta: "execução de reparos no sistema elétrico da Estação de Tratamento de Água (ETA)",
    eta_nao_identificado: "avaliação técnica da Estação de Tratamento de Água (ETA)",
  };

  return services[causeId] || "execução de serviços operacionais na Estação de Tratamento de Água (ETA)";
}

function isMissingAssetReference(draft: RequestDraft) {
  return requiresAssetReference(draft) && !draft.assetReference.trim();
}

function requiresAssetReference(draft: RequestDraft) {
  return requiresWellReference(draft);
}

function requiresWellReference(draft: RequestDraft) {
  return draft.typeId === "poco_emergencial" || (draft.typeId === "vazamento" && draft.causeId !== "ramal" && draft.stoppedSystem === "poco");
}

function formatWellCauseSuffix(value: string) {
  const codes = formatWellCodes(value);
  return parseWellNumbers(value).length > 1 ? `dos poços ${codes}` : `do poço ${codes}`;
}

function formatWellSubject(value: string) {
  const codes = formatWellCodes(value);
  return parseWellNumbers(value).length > 1 ? `dos poços ${codes}` : `do poço ${codes}`;
}

function formatWellCodes(value: string) {
  return joinWithConjunction(parseWellNumbers(value).map((number) => `P-${number.padStart(2, "0")}`));
}

function parseWellNumbers(value: string) {
  return value.split(/[,\s]+/).map((item) => item.trim()).filter(Boolean);
}

function joinWithConjunction(items: string[]) {
  if (items.length <= 1) return items[0] || "";
  if (items.length === 2) return `${items[0]} e ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} e ${items[items.length - 1]}`;
}

function requiresLocalizedArea(causeId: string) {
  return causeId === "ramal";
}

function isMissingStoppedSystem(draft: RequestDraft) {
  return requiresStoppedSystem(draft) && !draft.stoppedSystem;
}

function requiresStoppedSystem(draft: RequestDraft) {
  return draft.typeId === "vazamento" && draft.causeId !== "ramal";
}
