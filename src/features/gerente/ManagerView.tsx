import { useState } from "react";
import { ArrowLeft, ChevronRight, Clock3, TriangleAlert } from "lucide-react";
import type { CidadeResumo } from "../../types/domain";

type ManagerViewProps = {
  cidades: CidadeResumo[];
  title?: string;
  subtitle?: string;
  backLabel?: string;
  onOpenCity: (cityName: string) => void;
  onBack?: () => void;
};

type FilterType = "todas" | "abertas" | "sem_previsao" | "fora_do_prazo";

export function ManagerView({
  cidades,
  title = "Painel do Gerente",
  subtitle = "Ocorrências por município, previsões pendentes e fechamentos",
  backLabel,
  onOpenCity,
  onBack,
}: ManagerViewProps) {
  const [filter, setFilter] = useState<FilterType>("todas");

  const abertas = cidades.reduce((total, city) => total + city.openOccurrences, 0);
  const semPrevisao = cidades.reduce((total, city) => total + city.withoutForecast, 0);
  const foraDoPrazo = cidades.reduce((total, city) => total + city.overdue, 0);

  const filteredCidades = cidades.filter((city) => {
    if (filter === "abertas") return city.openOccurrences > 0;
    if (filter === "sem_previsao") return city.withoutForecast > 0;
    if (filter === "fora_do_prazo") return city.overdue > 0;
    return true; // "todas"
  });

  const sortedCidades = [...filteredCidades].sort((a, b) => {
    if (b.openOccurrences !== a.openOccurrences) {
      return b.openOccurrences - a.openOccurrences;
    }
    if (b.closedOccurrences !== a.closedOccurrences) {
      return b.closedOccurrences - a.closedOccurrences;
    }
    return a.name.localeCompare(b.name);
  });

  const toggleFilter = (newFilter: FilterType) => {
    setFilter((prev) => (prev === newFilter ? "todas" : newFilter));
  };

  return (
    <>
      <header className="page-heading">
        {onBack && backLabel ? (
          <button className="back-button" type="button" onClick={onBack}>
            <ArrowLeft size={17} />
            {backLabel}
          </button>
        ) : null}

        <div>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </header>

      <section className="kpi-row" aria-label="Indicadores principais">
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
      </section>

      <section className="city-stack" aria-label="Municípios atendidos">
        {sortedCidades.map((city) => (
          <article className="city-tile" key={city.name}>
            <button className="city-head" type="button" onClick={() => onOpenCity(city.name)}>
              <span>
                <strong>{city.name}</strong>
                <small>{formatCount(city.openOccurrences, "aberta", "abertas")} / {formatCount(city.closedOccurrences, "fechada", "fechadas")}</small>
              </span>
              <ChevronRight size={20} />
            </button>

            <div className="city-status-grid">
              <StatusBox label="Abertas" value={city.openOccurrences} tone={city.openOccurrences > 0 ? "primary" : "secondary"} muted={city.openOccurrences === 0} />
              <StatusBox label="Sem previsão" value={city.withoutForecast} muted={city.withoutForecast === 0} />
              <StatusBox label="Fora do prazo" value={city.overdue} muted={city.overdue === 0} />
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
