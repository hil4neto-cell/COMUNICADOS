import { useState } from "react";
import { ChevronRight, Clock3, Megaphone, TriangleAlert } from "lucide-react";
import type { CidadeResumo, RegionalResumo } from "../../types/domain";
import { ManagerView } from "../gerente/ManagerView";

type ManagementViewProps = {
  regionais: RegionalResumo[];
  cidadesDaRegional: CidadeResumo[];
  selectedRegional: RegionalResumo | null;
  onOpenRegional: (regionalId: string) => void;
  onBackToRegionals: () => void;
  onOpenCity: (cityName: string) => void;
};

type FilterType = "todas" | "abertas" | "sem_previsao" | "fora_do_prazo" | "aguardando_ascom";

export function ManagementView({
  regionais,
  cidadesDaRegional,
  selectedRegional,
  onOpenRegional,
  onBackToRegionals,
  onOpenCity,
}: ManagementViewProps) {
  const [filter, setFilter] = useState<FilterType>("todas");

  if (selectedRegional) {
    return (
      <ManagerView
        title={selectedRegional.name}
        subtitle="Municípios da regional, previsões pendentes e fechamentos"
        backLabel="Regionais"
        cidades={cidadesDaRegional}
        onBack={onBackToRegionals}
        onOpenCity={onOpenCity}
      />
    );
  }

  const abertas = regionais.reduce((total, regional) => total + regional.openOccurrences, 0);
  const semPrevisao = regionais.reduce((total, regional) => total + regional.withoutForecast, 0);
  const foraDoPrazo = regionais.reduce((total, regional) => total + regional.overdue, 0);
  const aguardandoAscom = regionais.reduce((total, regional) => total + regional.pendingCommunication, 0);

  const filteredRegionais = regionais.filter((regional) => {
    if (filter === "abertas") return regional.openOccurrences > 0;
    if (filter === "sem_previsao") return regional.withoutForecast > 0;
    if (filter === "fora_do_prazo") return regional.overdue > 0;
    if (filter === "aguardando_ascom") return regional.pendingCommunication > 0;
    return true;
  });

  const sortedRegionais = [...filteredRegionais].sort((a, b) => {
    if (b.openOccurrences !== a.openOccurrences) {
      return b.openOccurrences - a.openOccurrences;
    }
    return a.name.localeCompare(b.name);
  });

  const toggleFilter = (newFilter: FilterType) => {
    setFilter((prev) => (prev === newFilter ? "todas" : newFilter));
  };

  return (
    <>
      <header className="page-heading">
        <div>
          <h1>Gestão</h1>
          <p>Regionais, municípios críticos e comunicados pendentes</p>
        </div>
      </header>

      <section className="kpi-row management-kpis" aria-label="Indicadores da gestão">
        <KpiBox 
          label="Abertas" 
          value={abertas} 
          Icon={TriangleAlert} 
          tone="primary" 
          isActive={filter === "abertas" || filter === "todas"}
          onClick={() => toggleFilter("abertas")}
        />
        <KpiBox 
          label="Sem previsão" 
          value={semPrevisao} 
          Icon={Clock3} 
          isActive={filter === "sem_previsao"}
          onClick={() => toggleFilter("sem_previsao")}
        />
        <KpiBox 
          label="Fora do prazo" 
          value={foraDoPrazo} 
          Icon={Clock3} 
          isActive={filter === "fora_do_prazo"}
          onClick={() => toggleFilter("fora_do_prazo")}
        />
        <KpiBox 
          label="Aguardando ASCOM" 
          value={aguardandoAscom} 
          Icon={Megaphone} 
          isActive={filter === "aguardando_ascom"}
          onClick={() => toggleFilter("aguardando_ascom")}
        />
      </section>

      <section className="city-stack" aria-label="Regionais">
        {sortedRegionais.map((regional) => (
          <article className="city-tile" key={regional.id}>
            <button className="city-head" type="button" onClick={() => onOpenRegional(regional.id)}>
              <span>
                <strong>{regional.name}</strong>
                <small>{formatCount(regional.municipiosCount, "município", "municípios")} / {formatCount(regional.openOccurrences, "aberta", "abertas")}</small>
              </span>
              <ChevronRight size={20} />
            </button>

            <div className="city-status-grid">
              <StatusBox label="Abertas" value={regional.openOccurrences} tone={regional.openOccurrences > 0 ? "primary" : "secondary"} muted={regional.openOccurrences === 0} />
              <StatusBox label="Sem previsão" value={regional.withoutForecast} muted={regional.withoutForecast === 0} />
              <StatusBox label="Fora do prazo" value={regional.overdue} muted={regional.overdue === 0} />
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

function KpiBox({ 
  label, 
  value, 
  Icon, 
  tone = "secondary",
  isActive,
  onClick
}: { 
  label: string; 
  value: number; 
  Icon: typeof TriangleAlert; 
  tone?: "primary" | "secondary";
  isActive?: boolean;
  onClick?: () => void;
}) {
  return (
    <article 
      className={`kpi-box ${isActive ? "active" : ""}`}
      onClick={onClick}
      style={{ cursor: onClick ? "pointer" : "default" }}
    >
      <span>{label}</span>
      <div className="kpi-value">
        <Icon size={18} />
        <strong className={tone === "primary" || isActive ? "primary-text" : ""}>{value}</strong>
      </div>
    </article>
  );
}

function StatusBox({ label, value, tone = "secondary", muted = false }: { label: string; value: number; tone?: "primary" | "secondary"; muted?: boolean }) {
  return (
    <div className={muted ? "status-box muted" : "status-box"}>
      <span className={tone === "primary" ? "primary-text" : ""}>{label}</span>
      <strong className={tone === "primary" ? "primary-text" : ""}>{value}</strong>
    </div>
  );
}

function formatCount(value: number, singular: string, plural: string) {
  return `${value} ${value === 1 ? singular : plural}`;
}
