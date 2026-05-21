import { ChevronDown, LogOut, Mail, MapPinned, Phone, Search, ShieldCheck, UserRound } from "lucide-react";
import { useMemo, useState } from "react";
import type { CidadeResumo, PerfilUsuario, UsuarioMock } from "../../types/domain";

type ProfileViewProps = {
  perfil: PerfilUsuario;
  usuario?: UsuarioMock;
  contatos: UsuarioMock[];
  cidades: CidadeResumo[];
  onLogout: () => void;
};

export function ProfileView({ perfil, usuario, contatos, cidades, onLogout }: ProfileViewProps) {
  const profileLabel = profileLabels[perfil];
  const [contactsOpen, setContactsOpen] = useState(false);
  const [citySearch, setCitySearch] = useState("");
  const municipalityResults = useMemo(() => {
    const query = normalizeSearch(citySearch);
    if (!query) return [];

    return cidades
      .filter((cidade) => normalizeSearch(cidade.name).includes(query))
      .map((cidade) => ({
        cidade,
        responsaveis: getMunicipalityContacts(cidade, contatos),
      }));
  }, [citySearch, cidades, contatos]);

  return (
    <>
      <header className="page-heading">
        <div>
          <h1>Perfil</h1>
          <p>{profileLabel}</p>
        </div>
      </header>

      <section className="profile-content" aria-label="Dados do perfil">
        <div className="profile-panel">
          <div className="profile-avatar">
            <UserRound size={28} />
          </div>

          <div className="profile-main">
            <strong>{usuario?.nome || profileLabel}</strong>
            <span>{usuario?.status === "ativo" ? "Acesso ativo" : "Mock de acesso"}</span>
          </div>

          <div className="profile-info-list">
            <ProfileInfo icon={Mail} label="E-mail" value={usuario?.email || `${perfil}@caema.ma.gov.br`} />
            <ProfileInfo icon={Phone} label="Contato" value={usuario?.telefone || "Não informado"} />
            <ProfileInfo icon={ShieldCheck} label="Perfil" value={profileLabel} />
            <ProfileInfo icon={MapPinned} label="Vínculo" value={formatLinks(usuario)} />
          </div>
        </div>

        <div className="profile-search-panel">
          <div className="profile-section-title">
            <strong>Buscar responsável</strong>
            <span>Município</span>
          </div>

          <label className="profile-search-field">
            <Search size={16} />
            <input
              type="search"
              value={citySearch}
              onChange={(event) => setCitySearch(event.target.value)}
              placeholder="Pesquisar município"
              aria-label="Pesquisar município"
            />
          </label>

          {citySearch.trim() ? (
            <div className="profile-city-results">
              {municipalityResults.length > 0 ? (
                municipalityResults.map(({ cidade, responsaveis }) => (
                  <article className="profile-city-card" key={cidade.name}>
                    <span>
                      <strong>{cidade.name}</strong>
                      <small>{cidade.regionalName}</small>
                    </span>

                    {responsaveis.length > 0 ? (
                      <div className="profile-responsible-list">
                        {responsaveis.map((responsavel) => (
                          <ResponsibleContact contato={responsavel} key={responsavel.id} />
                        ))}
                      </div>
                    ) : (
                      <p>Nenhum responsável vinculado no mock.</p>
                    )}
                  </article>
                ))
              ) : (
                <p className="profile-empty-state">Nenhum município encontrado.</p>
              )}
            </div>
          ) : null}
        </div>

        <div className="profile-contacts-panel">
          <div className="profile-section-title">
            <strong>Contatos</strong>
            <span>{contactsOpen ? "Equipe de referência" : `${contatos.length} cadastrados`}</span>
          </div>

          <button className="profile-toggle-button" type="button" onClick={() => setContactsOpen((current) => !current)}>
            {contactsOpen ? "Ocultar contatos" : "Ver lista de contatos"}
            <ChevronDown size={16} aria-hidden="true" className={contactsOpen ? "is-open" : ""} />
          </button>

          {contactsOpen ? (
            <div className="profile-contact-list">
              {contatos.map((contato) => (
                <ContactCard contato={contato} key={contato.id} />
              ))}
            </div>
          ) : null}
        </div>

        <button className="profile-logout-button" type="button" onClick={onLogout}>
          <LogOut size={16} />
          Sair do perfil
        </button>
      </section>
    </>
  );
}

function ContactCard({ contato }: { contato: UsuarioMock }) {
  return (
    <article className="profile-contact-card">
      <span>
        <strong>{contato.nome}</strong>
        <small>{profileLabels[contato.perfil]}</small>
      </span>
      <span>
        <Phone size={14} />
        {contato.telefone}
      </span>
      <span>
        <Mail size={14} />
        {contato.email}
      </span>
    </article>
  );
}

function ResponsibleContact({ contato }: { contato: UsuarioMock }) {
  return (
    <article className="profile-responsible-card">
      <span>
        <small>{profileLabels[contato.perfil]}</small>
        <strong>{contato.nome}</strong>
      </span>
      <span>
        <Phone size={14} />
        {contato.telefone}
      </span>
      <span>
        <Mail size={14} />
        {contato.email}
      </span>
    </article>
  );
}

function ProfileInfo({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <article>
      <Icon size={16} />
      <span>
        <small>{label}</small>
        <strong>{value}</strong>
      </span>
    </article>
  );
}

function formatLinks(usuario?: UsuarioMock) {
  const links = [...(usuario?.municipios || []), ...(usuario?.regionais || [])];
  return links.length > 0 ? links.join(", ") : "Sem vínculo territorial";
}

function getMunicipalityContacts(cidade: CidadeResumo, contatos: UsuarioMock[]) {
  return contatos
    .filter((contato) => {
      if (contato.perfil !== "gerente" && contato.perfil !== "campo") return false;
      return contato.municipios.includes(cidade.name) || contato.regionais.includes(cidade.regionalName);
    })
    .sort((a, b) => getResponsibleOrder(a.perfil) - getResponsibleOrder(b.perfil));
}

function getResponsibleOrder(perfil: PerfilUsuario) {
  if (perfil === "gerente") return 0;
  if (perfil === "campo") return 1;
  return 2;
}

function normalizeSearch(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

const profileLabels: Record<PerfilUsuario, string> = {
  campo: "Campo",
  gerente: "Gerente",
  comunicacao: "ASCOM",
  gestao: "Gestão",
  admin: "Admin",
};
