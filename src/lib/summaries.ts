import type { CidadeResumo, Ocorrencia, Regional, RegionalResumo, StatusComunicacao } from "../types/domain";

export function buildCitySummaries(
  cidades: CidadeResumo[],
  ocorrencias: Ocorrencia[],
  regionais: Regional[],
  regionalId?: string,
) {
  const visibleCities = regionalId ? cidades.filter((city) => city.regionalId === regionalId) : cidades;

  return visibleCities.map((city) => {
    const cityOccurrences = ocorrencias.filter((item) => item.municipio === city.name);
    const openOccurrences = cityOccurrences.filter((item) => item.status !== "fechada");
    const closedOccurrences = city.closedOccurrences + cityOccurrences.filter((item) => item.status === "fechada").length;
    const regionalName = regionais.find((regional) => regional.id === city.regionalId)?.name || city.regionalName;

    return {
      ...city,
      regionalName,
      openOccurrences: openOccurrences.length,
      closedOccurrences,
      withoutForecast: openOccurrences.filter((item) => item.status === "sem_previsao").length,
      overdue: openOccurrences.filter((item) => item.status === "fora_do_prazo").length,
      pendingCommunication: cityOccurrences.reduce((total, item) => total + countPendingCommunication(item), 0),
    };
  });
}

export function buildRegionalSummaries(regionais: Regional[], cidades: CidadeResumo[], ocorrencias: Ocorrencia[]): RegionalResumo[] {
  return regionais.map((regional) => {
    const cityNames = new Set(cidades.filter((city) => city.regionalId === regional.id).map((city) => city.name));
    const regionalOccurrences = ocorrencias.filter((item) => item.regionalId === regional.id || cityNames.has(item.municipio));
    const openOccurrences = regionalOccurrences.filter((item) => item.status !== "fechada");

    return {
      id: regional.id,
      name: regional.name,
      municipiosCount: cityNames.size,
      openOccurrences: openOccurrences.length,
      withoutForecast: openOccurrences.filter((item) => item.status === "sem_previsao").length,
      overdue: openOccurrences.filter((item) => item.status === "fora_do_prazo").length,
      pendingCommunication: regionalOccurrences.reduce((total, item) => total + countPendingCommunication(item), 0),
    };
  });
}

export function getRegionalIdForCity(cidades: CidadeResumo[], municipio: string) {
  return cidades.find((city) => city.name === municipio)?.regionalId || "";
}

export function isCommunicationPending(status: StatusComunicacao) {
  return status === "pendente" || status === "pedido_alteracao";
}

function countPendingCommunication(occurrence: Ocorrencia) {
  const comunicado = isCommunicationPending(occurrence.comunicacaoStatus) ? 1 : 0;
  const notas = occurrence.notasEsclarecimento.filter((nota) => isCommunicationPending(nota.status)).length;

  return comunicado + notas;
}
