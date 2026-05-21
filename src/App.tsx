import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import type {
  DestinoPendencia,
  MensagemAscom,
  Ocorrencia,
  OrigemPendencia,
  PedidoAlteracaoComunicacao,
  PerfilUsuario,
  PrevisaoOcorrencia,
  StatusComunicacao,
  StatusOcorrencia,
  TipoPendencia,
  ViewId,
  QueueFilter,
  UsuarioMock,
} from "./types/domain";
import type { NewOccurrenceInput } from "./features/solicitar-comunicado/requestTypes";
import { AppShell } from "./layout/AppShell";
import { cidades, ocorrenciasIniciais, regionais, usuariosMock } from "./data/mockData";
import { buildCitySummaries, buildRegionalSummaries, getRegionalIdForCity } from "./lib/summaries";
import { LoginView } from "./features/auth/LoginView";

const ManagerView = lazy(() => import("./features/gerente/ManagerView").then((module) => ({ default: module.ManagerView })));
const FieldView = lazy(() => import("./features/campo/FieldView").then((module) => ({ default: module.FieldView })));
const RequestComunicadoView = lazy(() => import("./features/solicitar-comunicado/RequestComunicadoView").then((module) => ({ default: module.RequestComunicadoView })));
const CommunicationView = lazy(() => import("./features/comunicacao/CommunicationView").then((module) => ({ default: module.CommunicationView })));
const ManagementView = lazy(() => import("./features/gestao/ManagementView").then((module) => ({ default: module.ManagementView })));
const AdminView = lazy(() => import("./features/admin/AdminView").then((module) => ({ default: module.AdminView })));
const ProfileView = lazy(() => import("./features/perfil/ProfileView").then((module) => ({ default: module.ProfileView })));

const viewsByRole: Record<PerfilUsuario, ViewId[]> = {
  campo: ["campo", "solicitar", "perfil"],
  gerente: ["campo", "gerente", "solicitar", "perfil"],
  comunicacao: ["comunicacao", "perfil"],
  gestao: ["campo", "gestao", "solicitar", "perfil"],
  admin: ["campo", "gerente", "comunicacao", "gestao", "admin"],
};

type AppRoute = {
  view: ViewId;
  city: string;
  regionalId: string | null;
  ascomFilter?: QueueFilter;
};

function App() {
  const [perfilAtual, setPerfilAtual] = useState<PerfilUsuario>("admin");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const allowedViews = viewsByRole[perfilAtual];
  const initialRoute = useMemo(() => normalizeRoute(readRouteFromLocation(), allowedViews, getDefaultRoute("admin")), []);
  const [activeView, setActiveView] = useState<ViewId>(initialRoute.view);
  const [selectedCity, setSelectedCity] = useState(initialRoute.city);
  const [selectedRegionalId, setSelectedRegionalId] = useState<string | null>(initialRoute.regionalId);
  const [ascomFilter, setAscomFilter] = useState<QueueFilter>(initialRoute.ascomFilter || "todos");
  const [usuarios, setUsuarios] = useState<UsuarioMock[]>(usuariosMock);
  const [occurrences, setOccurrences] = useState<Ocorrencia[]>(ocorrenciasIniciais);
  const cityNames = useMemo(() => cidades.map((city) => city.name), []);

  const citySummaries = useMemo(() => buildCitySummaries(cidades, occurrences, regionais), [occurrences]);
  const regionalSummaries = useMemo(() => buildRegionalSummaries(regionais, cidades, occurrences), [occurrences]);
  const selectedRegional = regionalSummaries.find((regional) => regional.id === selectedRegionalId) || null;
  const currentUser = usuarios.find((usuario) => usuario.perfil === perfilAtual);
  const selectedRegionalCitySummaries = useMemo(
    () => buildCitySummaries(cidades, occurrences, regionais, selectedRegionalId || undefined),
    [occurrences, selectedRegionalId],
  );
  const selectedCityOccurrences = occurrences.filter((item) => item.municipio === selectedCity && item.status !== "fechada");

  useEffect(() => {
    function handlePopState() {
      const route = normalizeRoute(readRouteFromLocation(), allowedViews, getDefaultRoute(perfilAtual));
      applyRoute(route);
    }

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [allowedViews, perfilAtual]);

  function login(perfil: PerfilUsuario) {
    const nextAllowedViews = viewsByRole[perfil];
    const nextRoute = normalizeRoute(readRouteFromLocation(), nextAllowedViews, getDefaultRoute(perfil));

    setPerfilAtual(perfil);
    setIsAuthenticated(true);
    applyRoute(nextRoute);
    writeRouteToHistory(nextRoute, "replace");
  }

  function logout() {
    setIsAuthenticated(false);
    setPerfilAtual("admin");
    applyRoute(getDefaultRoute("admin"));
    window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  }

  function addUsuario(usuario: Omit<UsuarioMock, "id" | "ultimoAcesso">) {
    setUsuarios((current) => [
      ...current,
      {
        ...usuario,
        id: Math.max(0, ...current.map((u) => u.id)) + 1,
        ultimoAcesso: "Nunca acessou",
      },
    ]);
  }

  function updateUsuario(updated: UsuarioMock) {
    setUsuarios((current) => current.map((u) => u.id === updated.id ? updated : u));
  }

  function navigate(view: ViewId, ascomFilter?: QueueFilter) {
    if (!allowedViews.includes(view)) {
      return;
    }

    goToRoute({
      view,
      city: selectedCity,
      regionalId: view === "gestao" ? null : selectedRegionalId,
      ascomFilter: ascomFilter || "todos",
    });
  }

  function openCity(cityName: string) {
    goToRoute({ view: "campo", city: cityName, regionalId: null });
  }

  function openRegional(regionalId: string) {
    goToRoute({ view: "gestao", city: selectedCity, regionalId });
  }

  function createOccurrence(occurrence: NewOccurrenceInput) {
    setOccurrences((current) => [
      {
        ...occurrence,
        id: Math.max(0, ...current.map((item) => item.id)) + 1,
        regionalId: getRegionalIdForCity(cidades, occurrence.municipio),
        mensagensAscom: [],
        pendencias: [],
        notasEsclarecimento: [],
      },
      ...current,
    ]);
    goToRoute({ view: "campo", city: occurrence.municipio, regionalId: null });
  }

  function goToRoute(route: AppRoute, mode: "push" | "replace" = "push") {
    const nextRoute = normalizeRoute(route, allowedViews, getDefaultRoute(perfilAtual));
    applyRoute(nextRoute);
    writeRouteToHistory(nextRoute, mode);
  }

  function applyRoute(route: AppRoute) {
    setActiveView(route.view);
    setSelectedCity(route.city);
    setSelectedRegionalId(route.view === "gestao" ? route.regionalId : null);
    setAscomFilter(route.ascomFilter || "todos");
  }

  function closeOccurrence(id: number) {
    setOccurrences((current) => current.map((item) => item.id === id
      ? resolveFieldPendings({ ...item, status: "fechada" })
      : item));
  }

  function updateOccurrenceForecast(id: number, previsao: PrevisaoOcorrencia, mode: "informar" | "alterar") {
    setOccurrences((current) => current.map((item) => {
      if (item.id !== id) return item;

      const pendingTypes: TipoPendencia[] = mode === "alterar"
        ? ["previsao", "prazo", "atualizacao"]
        : ["previsao", "atualizacao"];

      return resolveFieldPendings({
        ...item,
        previsao: previsao.texto,
        previsaoDetalhada: previsao,
        status: item.status === "fechada" ? "fechada" : previsao.modo === "sem_previsao" ? "sem_previsao" : "aberta",
      }, pendingTypes);
    }));
  }

  function sendAscomObservation(id: number, origem: MensagemAscom["origem"], texto: string) {
    const nextText = texto.trim();
    if (!nextText) return;

    setOccurrences((current) => current.map((item) => {
      if (item.id !== id) return item;

      return resolveFieldPendings({
        ...item,
        mensagensAscom: [
          {
            id: getNextAscomMessageId(current),
            origem,
            texto: nextText,
            criadaEm: getNowLabel(),
          },
          ...item.mensagensAscom,
        ],
      }, ["atualizacao"]);
    }));
  }

  function submitClarificationNote(id: number, texto: string) {
    const nextText = texto.trim();
    if (!nextText) return;

    setOccurrences((current) => current.map((item) => {
      if (item.id !== id) return item;

      const editableNoteIndex = item.notasEsclarecimento.findIndex((note) => note.status !== "publicado");
      const nextNotes = editableNoteIndex >= 0
        ? item.notasEsclarecimento.map((note, index) => index === editableNoteIndex ? {
          ...note,
          texto: nextText,
          status: "pendente" as const,
          criadaEm: getNowLabel(),
          publicadaEm: undefined,
        } : note)
        : [
          {
            id: getNextNoteId(current),
            texto: nextText,
            status: "pendente" as const,
            criadaEm: getNowLabel(),
          },
          ...item.notasEsclarecimento,
        ];

      return resolveManagerPendings(
        resolveCommunicationPendings({ ...item, notasEsclarecimento: nextNotes }, "nota"),
        ["prazo", "nota_esclarecimento"],
      );
    }));
  }

  function updateCommunicationStatus(
    occurrenceId: number,
    kind: "comunicado" | "nota",
    status: StatusComunicacao,
    noteId?: number,
    pedidoAlteracao?: PedidoAlteracaoComunicacao,
  ) {
    setOccurrences((current) => current.map((item) => {
      if (item.id !== occurrenceId) return item;

      if (kind === "nota") {
        const updatedNotes = item.notasEsclarecimento.map((note) => note.id === noteId ? {
          ...note,
          status,
          publicadaEm: status === "publicado" ? getNowLabel() : note.publicadaEm,
        } : note);

        if (status === "pedido_alteracao") {
          return appendPending(
            { ...item, notasEsclarecimento: updatedNotes },
            "nota_esclarecimento",
            "comunicacao",
            "gerente",
            getChangeRequestMessage(pedidoAlteracao, "nota"),
          );
        }

        return status === "publicado"
          ? resolveCommunicationPendings({ ...item, notasEsclarecimento: updatedNotes }, "nota")
          : { ...item, notasEsclarecimento: updatedNotes };
      }

      const nextOccurrence = {
        ...item,
        comunicacaoStatus: status,
        comunicacaoPublicadoEm: status === "publicado" ? getNowLabel() : item.comunicacaoPublicadoEm,
        observacaoInterna: status === "pedido_alteracao"
          ? getChangeRequestMessage(pedidoAlteracao, "comunicado")
          : status === "publicado" && item.comunicacaoStatus === "pedido_alteracao"
            ? "Publicado pela ASCOM após ajuste solicitado."
            : item.observacaoInterna,
      };

      if (status === "pedido_alteracao") {
        return appendPending(
          nextOccurrence,
          getChangeRequestPendingType(pedidoAlteracao, "comunicado"),
          "comunicacao",
          "campo",
          getChangeRequestMessage(pedidoAlteracao, "comunicado"),
        );
      }

      return status === "publicado" ? resolveCommunicationPendings(nextOccurrence, "comunicado") : nextOccurrence;
    }));
  }

  function updateCommunicationText(occurrenceId: number, kind: "comunicado" | "nota", texto: string, noteId?: number) {
    const nextText = texto.trim();
    if (!nextText) return;

    setOccurrences((current) => current.map((item) => {
      if (item.id !== occurrenceId) return item;

      if (kind === "nota") {
        return {
          ...item,
          notasEsclarecimento: item.notasEsclarecimento.map((note) => note.id === noteId ? {
            ...note,
            texto: nextText,
          } : note),
        };
      }

      return {
        ...item,
        textoComunicado: nextText,
      };
    }));
  }

  function resendCommunication(id: number) {
    setOccurrences((current) => current.map((item) => item.id === id ? {
      ...item,
      comunicacaoStatus: "pendente",
      observacaoInterna: "Ajuste reenviado pelo campo para revisão da ASCOM.",
      pendencias: item.pendencias.map((pending) => pending.origem === "comunicacao" && pending.destino === "campo"
        ? { ...pending, status: "resolvida" as const }
        : pending),
    } : item));
  }

  function requestPending(occurrenceId: number, tipo: TipoPendencia, origem: OrigemPendencia, destino: DestinoPendencia) {
    setOccurrences((current) => current.map((item) => item.id === occurrenceId ? appendPending(item, tipo, origem, destino) : item));
  }

  function chargeOccurrence(occurrence: Ocorrencia) {
    const charge = getChargeConfig(perfilAtual, occurrence.status);
    if (!charge) return;

    requestPending(occurrence.id, charge.tipo, charge.origem, charge.destino);
  }

  function resolvePending(occurrenceId: number, pendingId: number) {
    setOccurrences((current) => current.map((item) => item.id === occurrenceId ? {
      ...item,
      pendencias: item.pendencias.map((pending) => pending.id === pendingId ? { ...pending, status: "resolvida" } : pending),
    } : item));
  }

  function respondPending(occurrenceId: number, pendingId: number, resposta: string) {
    const nextResponse = resposta.trim();
    if (!nextResponse) return;

    setOccurrences((current) => current.map((item) => item.id === occurrenceId ? {
      ...item,
      pendencias: item.pendencias.map((pending) => pending.id === pendingId ? {
        ...pending,
        status: "resolvida" as const,
        resposta: nextResponse,
        respondidaEm: getNowLabel(),
      } : pending),
    } : item));
  }

  if (!isAuthenticated) {
    return <LoginView onLogin={login} />;
  }

  return (
    <AppShell activeView={activeView} allowedViews={allowedViews} perfilAtual={perfilAtual} onNavigate={navigate}>
      <Suspense fallback={<div className="app-loading">Carregando...</div>}>
        {activeView === "campo" ? (
          <FieldView
            municipio={selectedCity}
            ocorrencias={selectedCityOccurrences}
            viewerMode={getFieldViewerMode(perfilAtual)}
            onChargeOccurrence={perfilAtual === "gerente" || perfilAtual === "gestao" ? chargeOccurrence : undefined}
            onCloseOccurrence={closeOccurrence}
            onResendCommunication={resendCommunication}
            onResolvePending={resolvePending}
            onUpdateForecast={updateOccurrenceForecast}
            onSendAscomObservation={sendAscomObservation}
            onSubmitClarificationNote={submitClarificationNote}
            onRespondPending={respondPending}
          />
        ) : null}

        {activeView === "gerente" ? (
          <ManagerView
            cidades={citySummaries}
            onOpenCity={openCity}
          />
        ) : null}

        {activeView === "comunicacao" ? (
          <CommunicationView
            ocorrencias={occurrences}
            onUpdateStatus={updateCommunicationStatus}
            onUpdateText={updateCommunicationText}
            filter={ascomFilter}
            onFilterChange={(f) => goToRoute({ view: "comunicacao", city: selectedCity, regionalId: null, ascomFilter: f }, "replace")}
          />
        ) : null}

        {activeView === "gestao" ? (
          <ManagementView
            regionais={regionalSummaries}
            cidadesDaRegional={selectedRegionalCitySummaries}
            selectedRegional={selectedRegional}
            onOpenRegional={openRegional}
            onBackToRegionals={() => goToRoute({ view: "gestao", city: selectedCity, regionalId: null })}
            onOpenCity={openCity}
          />
        ) : null}

        {activeView === "admin" ? (
          <AdminView usuarios={usuarios} onAddUsuario={addUsuario} onUpdateUsuario={updateUsuario} />
        ) : null}

        {activeView === "perfil" ? (
          <ProfileView perfil={perfilAtual} usuario={currentUser} contatos={usuarios} cidades={cidades} onLogout={logout} />
        ) : null}

        {activeView === "solicitar" ? (
          <RequestComunicadoView
            municipio={selectedCity}
            municipios={cityNames}
            onBack={() => goToRoute({ view: "campo", city: selectedCity, regionalId: null })}
            onCreateOccurrence={createOccurrence}
          />
        ) : null}
      </Suspense>
    </AppShell>
  );
}

function readRouteFromLocation(): Partial<AppRoute> {
  const rawHash = window.location.hash.replace(/^#\/?/, "");
  const [rawView, rawSearch = ""] = rawHash.split("?");
  const params = new URLSearchParams(rawSearch);

  return {
    view: isViewId(rawView) ? rawView : undefined,
    city: params.get("cidade") || undefined,
    regionalId: params.get("regional") || null,
    ascomFilter: (params.get("filtro") as QueueFilter) || undefined,
  };
}

function writeRouteToHistory(route: AppRoute, mode: "push" | "replace") {
  const nextHash = buildRouteHash(route);
  if (window.location.hash === nextHash) return;

  if (mode === "replace") {
    window.history.replaceState(null, "", nextHash);
    return;
  }

  window.history.pushState(null, "", nextHash);
}

function buildRouteHash(route: AppRoute) {
  const params = new URLSearchParams();

  if (route.view === "campo" || route.view === "solicitar") {
    params.set("cidade", route.city);
  }

  if (route.view === "gestao" && route.regionalId) {
    params.set("regional", route.regionalId);
  }

  if (route.view === "comunicacao" && route.ascomFilter) {
    params.set("filtro", route.ascomFilter);
  }

  const query = params.toString();
  return `#/${route.view}${query ? `?${query}` : ""}`;
}

function normalizeRoute(route: Partial<AppRoute>, allowedViews: ViewId[], fallback: AppRoute): AppRoute {
  const view = route.view && allowedViews.includes(route.view) ? route.view : fallback.view;
  const city = route.city && cidades.some((cidade) => cidade.name === route.city) ? route.city : fallback.city;
  const regionalId = route.regionalId && regionais.some((regional) => regional.id === route.regionalId) ? route.regionalId : null;

  return {
    view,
    city,
    regionalId: view === "gestao" ? regionalId : null,
    ascomFilter: route.ascomFilter || fallback.ascomFilter || "todos",
  };
}

function getDefaultRoute(perfil: PerfilUsuario): AppRoute {
  return {
    view: getDefaultView(perfil),
    city: "Barreirinhas",
    regionalId: null,
    ascomFilter: "todos",
  };
}

function getDefaultView(perfil: PerfilUsuario): ViewId {
  if (perfil === "admin") return "admin";
  if (perfil === "gerente") return "gerente";
  if (perfil === "comunicacao") return "comunicacao";
  if (perfil === "gestao") return "gestao";
  return "campo";
}

function isViewId(value: string): value is ViewId {
  return value === "campo"
    || value === "gerente"
    || value === "comunicacao"
    || value === "gestao"
    || value === "admin"
    || value === "solicitar"
    || value === "perfil";
}

function appendPending(
  occurrence: Ocorrencia,
  tipo: TipoPendencia,
  origem: OrigemPendencia,
  destino: DestinoPendencia,
  customMessage?: string,
): Ocorrencia {
  const hasSameOpenPending = occurrence.pendencias.some((pending) => (
    pending.status === "aberta"
    && pending.tipo === tipo
    && pending.origem === origem
    && pending.destino === destino
  ));

  if (hasSameOpenPending) {
    return occurrence;
  }

  return {
    ...occurrence,
    pendencias: [
      {
        id: getNextPendingId([occurrence]),
        tipo,
        origem,
        destino,
        status: "aberta",
        mensagem: customMessage || getPendingMessage(tipo, origem, destino),
        criadaEm: getNowLabel(),
      },
      ...occurrence.pendencias,
    ],
  };
}

function resolveCommunicationPendings(occurrence: Ocorrencia, kind: "comunicado" | "nota"): Ocorrencia {
  return {
    ...occurrence,
    pendencias: occurrence.pendencias.map((pending) => {
      if (pending.status !== "aberta" || pending.origem !== "comunicacao") return pending;

      const isRelatedPending = kind === "nota"
        ? pending.destino === "gerente" && pending.tipo === "nota_esclarecimento"
        : pending.destino === "campo";

      return isRelatedPending ? { ...pending, status: "resolvida" as const } : pending;
    }),
  };
}

function resolveFieldPendings(occurrence: Ocorrencia, types?: TipoPendencia[]): Ocorrencia {
  return {
    ...occurrence,
    pendencias: occurrence.pendencias.map((pending) => {
      if (pending.status !== "aberta" || pending.destino !== "campo") return pending;
      if (types && !types.includes(pending.tipo)) return pending;

      return { ...pending, status: "resolvida" as const };
    }),
  };
}

function resolveManagerPendings(occurrence: Ocorrencia, types?: TipoPendencia[]): Ocorrencia {
  return {
    ...occurrence,
    pendencias: occurrence.pendencias.map((pending) => {
      if (pending.status !== "aberta" || pending.destino !== "gerente") return pending;
      if (types && !types.includes(pending.tipo)) return pending;

      return { ...pending, status: "resolvida" as const };
    }),
  };
}

function getChangeRequestPendingType(
  pedidoAlteracao: PedidoAlteracaoComunicacao | undefined,
  kind: "comunicado" | "nota",
): TipoPendencia {
  if (kind === "nota") return "nota_esclarecimento";
  if (pedidoAlteracao?.motivo === "previsao") return "previsao";
  return "atualizacao";
}

function getChangeRequestMessage(pedidoAlteracao: PedidoAlteracaoComunicacao | undefined, kind: "comunicado" | "nota") {
  const fallback = kind === "nota"
    ? "ASCOM solicitou ajuste na nota de esclarecimento antes da publicação."
    : "ASCOM solicitou ajuste nas informações antes da publicação.";

  if (!pedidoAlteracao?.mensagem.trim()) return fallback;

  return `ASCOM solicitou ajuste: ${pedidoAlteracao.mensagem.trim()}`;
}

function getNextPendingId(occurrences: Ocorrencia[]) {
  return Math.max(0, ...occurrences.flatMap((item) => item.pendencias.map((pending) => pending.id))) + 1;
}

function getNextNoteId(occurrences: Ocorrencia[]) {
  return Math.max(0, ...occurrences.flatMap((item) => item.notasEsclarecimento.map((note) => note.id))) + 1;
}

function getNextAscomMessageId(occurrences: Ocorrencia[]) {
  return Math.max(0, ...occurrences.flatMap((item) => item.mensagensAscom.map((message) => message.id))) + 1;
}

function getPendingMessage(tipo: TipoPendencia, origem: OrigemPendencia, destino: DestinoPendencia) {
  const requester = origem === "gestao" ? "A gestão" : origem === "gerente" ? "O gerente" : "A comunicação";
  const target = destino === "gerente" ? "à gerência" : "ao campo";

  const messages: Record<TipoPendencia, string> = {
    previsao: `${requester} solicitou previsão atualizada ${target}.`,
    atualizacao: `${requester} solicitou atualização da situação ${target}.`,
    prazo: `${requester} solicitou posicionamento sobre prazo estourado ${target}.`,
    nota_esclarecimento: `${requester} solicitou ajuste na nota de esclarecimento.`,
  };

  return messages[tipo];
}

function getFieldViewerMode(perfil: PerfilUsuario) {
  if (perfil === "gerente") return "gerente";
  if (perfil === "gestao") return "gestao";
  if (perfil === "admin") return "admin";
  return "campo";
}

function getChargeConfig(perfil: PerfilUsuario, status: StatusOcorrencia): { tipo: TipoPendencia; origem: OrigemPendencia; destino: DestinoPendencia } | null {
  if (perfil !== "gerente" && perfil !== "gestao") return null;

  const tipo: TipoPendencia = status === "fora_do_prazo"
    ? "prazo"
    : status === "sem_previsao"
      ? "previsao"
      : "atualizacao";

  return {
    tipo,
    origem: perfil === "gestao" ? "gestao" : "gerente",
    destino: perfil === "gestao" ? "gerente" : "campo",
  };
}

function getNowLabel() {
  const date = new Date();
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const hour = String(date.getHours()).padStart(2, "0");
  const minute = String(date.getMinutes()).padStart(2, "0");

  return `${day}/${month} ${hour}h${minute}`;
}

export default App;
