import { useState, useMemo } from "react";
import {
  IconUserPlus,
  IconSearch,
  IconAdjustments,
  IconFileText,
  IconX,
  IconCheck,
  IconGitMerge,
  IconGitBranch,
  IconMapPin,
  IconBuilding,
  IconEdit,
  IconHistory,
  IconTrash,
  IconInfoCircle
} from "@tabler/icons-react";
import type { PerfilUsuario, UsuarioMock } from "../../types/domain";
import { cidades, regionais } from "../../data/mockData";

type AdminTab = "usuarios" | "bairros" | "formulario" | "comunicacao" | "auditoria";

type AdminViewProps = {
  usuarios: UsuarioMock[];
  onAddUsuario: (usuario: Omit<UsuarioMock, "id" | "ultimoAcesso">) => void;
  onUpdateUsuario: (usuario: UsuarioMock) => void;
};

const tabs: { id: AdminTab; label: string }[] = [
  { id: "usuarios", label: "Usuários" },
  { id: "bairros", label: "Bairros" },
  { id: "formulario", label: "Formulário" },
  { id: "comunicacao", label: "Comunicação" },
  { id: "auditoria", label: "Auditoria" },
];

const initialBairrosDuplicados = [
  {
    municipio: "Pinheiro",
    nomeBase: "Vila Nova",
    similares: ["Vl. Nova", "Vila nova"],
    ocorrencias: 3,
  },
  {
    municipio: "Pinheiro",
    nomeBase: "Matriz",
    similares: ["Bairro Matriz", "Centro Matriz"],
    ocorrencias: 2,
  },
];

const initialAuditEvents = [
  { action: "Helena Duarte criou usuário Campo Pinheiro", time: "Hoje, 08h42" },
  { action: "Carlos Eduardo solicitou previsão para Pinheiro", time: "Hoje, 09h15" },
  { action: "Marina Sousa publicou comunicado de Pinheiro", time: "Hoje, 09h36" },
  { action: "Roberto Menezes cobrou gerente da Regional Pinheiro (OCNP)", time: "Ontem, 18h10" },
];

export function AdminView({ usuarios, onAddUsuario, onUpdateUsuario }: AdminViewProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>("usuarios");
  const [searchQuery, setSearchQuery] = useState("");
  const [profileFilter, setProfileFilter] = useState<PerfilUsuario | "todos">("todos");

  // Dynamic states
  const [bairros, setBairros] = useState(initialBairrosDuplicados);
  const [auditLogs, setAuditLogs] = useState(initialAuditEvents);
  const [toasts, setToasts] = useState<{ id: number; message: string; type: "success" | "info" }[]>([]);

  const [formConfigs, setFormConfigs] = useState([
    { id: "tipos_ativos", title: "Tipos ativos", description: "Emergencial, Programada e recorrência futura" },
    { id: "causas", title: "Causas", description: "Poço, ETA, vazamento, energia e furto" },
    { id: "regras", title: "Regras", description: "Pular previsão, área localizada e sistema que parou" },
    { id: "horarios", title: "Horários", description: "06:00 a 22:00, de 30 em 30 minutos" },
  ]);

  const [comunicacaoConfigs, setComunicacaoConfigs] = useState([
    { id: "status_ascom", title: "Status ASCOM", description: "Pendente, Publicado e Pedido de alteração" },
    { id: "templates", title: "Templates", description: "Comunicado, nota e normalização" },
    { id: "area_afetada", title: "Área afetada", description: "ASCOM revisa bairro, rua e localidade ao publicar" },
    { id: "linguagem", title: "Linguagem", description: "Padrão institucional CAEMA" },
  ]);

  // Modal control states
  const [activeModal, setActiveModal] = useState<"user_form" | "config_edit" | "merge_confirm" | null>(null);
  const [userModalMode, setUserModalMode] = useState<"create" | "edit" | "vinculos">("create");
  const [selectedUser, setSelectedUser] = useState<UsuarioMock | null>(null);
  const [selectedConfig, setSelectedConfig] = useState<{ id: string; title: string; description: string; isForm: boolean } | null>(null);
  const [selectedBairro, setSelectedBairro] = useState<typeof initialBairrosDuplicados[0] | null>(null);
  const [mergeOption, setMergeOption] = useState<"unir" | "separar" | null>(null);

  // Toast Helper
  function triggerToast(message: string, type: "success" | "info" = "success") {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }

  // Add event to audit log
  function addAuditEvent(action: string) {
    const time = "Agora";
    setAuditLogs((prev) => [{ action, time }, ...prev]);
  }

  // Profile counts from the current state array
  const usuariosPorPerfil = useMemo(() => {
    return usuarios.reduce((acc, u) => {
      acc[u.perfil] = (acc[u.perfil] || 0) + 1;
      return acc;
    }, {} as Record<PerfilUsuario, number>);
  }, [usuarios]);

  // Filtered users
  const filteredUsers = useMemo(() => {
    return usuarios.filter((u) => {
      const matchesSearch = u.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            u.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesProfile = profileFilter === "todos" || u.perfil === profileFilter;
      return matchesSearch && matchesProfile;
    });
  }, [usuarios, searchQuery, profileFilter]);

  // Open modals
  function openCreateUserModal() {
    setUserModalMode("create");
    setSelectedUser(null);
    setActiveModal("user_form");
  }

  function openEditUserModal(user: UsuarioMock, mode: "edit" | "vinculos") {
    setUserModalMode(mode);
    setSelectedUser(user);
    setActiveModal("user_form");
  }

  function openConfigEditModal(config: { id: string; title: string; description: string }, isForm: boolean) {
    setSelectedConfig({ ...config, isForm });
    setActiveModal("config_edit");
  }

  function openMergeModal(bairro: typeof initialBairrosDuplicados[0], option: "unir" | "separar") {
    setSelectedBairro(bairro);
    setMergeOption(option);
    setActiveModal("merge_confirm");
  }

  return (
    <>
      <header className="page-heading admin-heading">
        <div>
          <h1>Admin</h1>
          <p>Usuários, vínculos, território, regras e auditoria</p>
        </div>

        <button className="request-button admin-primary-action" type="button" onClick={openCreateUserModal}>
          <IconUserPlus size={17} />
          Novo usuário
        </button>
      </header>

      <nav className="admin-tabs" aria-label="Seções do admin">
        {tabs.map((tab) => (
          <button
            className={activeTab === tab.id ? "admin-tab active" : "admin-tab"}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            key={tab.id}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <section className="admin-content">
        {activeTab === "usuarios" && (
          <>
            <div className="admin-tools-row">
              <label className="admin-search w-full">
                <IconSearch size={15} />
                <input
                  placeholder="Buscar por nome ou email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </label>
            </div>

            <div className="admin-profile-grid" aria-label="Usuários por perfil">
              {profileOrder.map((perfil) => (
                <div
                  className={`admin-mini-box cursor-pointer border transition ${profileFilter === perfil ? "border-blue-500 bg-blue-50/50" : "border-transparent"}`}
                  key={perfil}
                  onClick={() => {
                    setProfileFilter((prev) => (prev === perfil ? "todos" : perfil));
                  }}
                >
                  <span>{profileLabels[perfil]}</span>
                  <strong>{usuariosPorPerfil[perfil] || 0}</strong>
                </div>
              ))}
            </div>

            <div className="admin-list">
              {filteredUsers.length === 0 ? (
                <div className="text-center py-8 border border-dashed border-slate-200 rounded-lg text-slate-400 text-xs">
                  Nenhum usuário encontrado para esta busca ou filtro.
                </div>
              ) : (
                filteredUsers.map((usuario) => (
                  <article className="admin-user-card hover:border-slate-300 transition-colors" key={usuario.id}>
                    <div className="admin-user-head">
                      <span>
                        <strong className="text-slate-800 text-sm font-semibold">{usuario.nome}</strong>
                        <small className="text-slate-500 text-xs font-normal">{usuario.email}</small>
                      </span>
                      <ProfilePill perfil={usuario.perfil} />
                    </div>

                    <div className="admin-user-meta text-[11px] text-slate-500 my-1.5 flex gap-4">
                      <span>Status: <b className={usuario.status === "ativo" ? "text-emerald-600 font-semibold" : "text-rose-500 font-semibold"}>{usuario.status === "ativo" ? "Ativo" : "Inativo"}</b></span>
                      <span>Último Acesso: <b>{usuario.ultimoAcesso}</b></span>
                    </div>

                    <ChipRow values={[...usuario.municipios, ...usuario.regionais]} emptyLabel="Sem vínculo territorial" />

                    <div className="admin-row-actions mt-2 pt-2 border-t border-slate-100">
                      <button type="button" onClick={() => openEditUserModal(usuario, "edit")} className="hover:bg-slate-50 hover:border-slate-300 transition">
                        <IconEdit size={12} className="inline mr-1" />
                        Editar
                      </button>
                      <button type="button" onClick={() => openEditUserModal(usuario, "vinculos")} className="hover:bg-slate-50 hover:border-slate-300 transition">
                        <IconMapPin size={12} className="inline mr-1" />
                        Vínculos
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          </>
        )}

        {activeTab === "bairros" && (
          <div className="admin-list">
            {bairros.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-slate-200 rounded-lg text-slate-400 text-xs">
                Todos os bairros estão consolidados e limpos. Sem duplicados identificados!
              </div>
            ) : (
              bairros.map((bairro) => (
                <article className="admin-config-card" key={`${bairro.municipio}-${bairro.nomeBase}`}>
                  <div className="admin-config-head">
                    <span>
                      <strong>{bairro.nomeBase}</strong>
                      <small>{bairro.municipio}</small>
                    </span>
                    <span className="admin-alert-pill">Possível duplicado</span>
                  </div>
                  <div className="admin-two-column my-2">
                    <div>
                      <small className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider mb-1">Variações encontradas</small>
                      <ChipRow values={bairro.similares} emptyLabel="Nenhuma" />
                    </div>
                    <div className="bg-slate-50 p-2 rounded border border-slate-100 flex flex-col justify-center">
                      <small className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Ocorrências associadas</small>
                      <strong className="text-slate-700 text-base">{bairro.ocorrencias} ocorrências</strong>
                    </div>
                  </div>
                  <div className="admin-row-actions pt-2 border-t border-slate-100 flex gap-2">
                    <button
                      type="button"
                      onClick={() => openMergeModal(bairro, "unir")}
                      className="flex-1 justify-center bg-blue-50 text-blue-700 hover:bg-blue-100 hover:border-blue-300 transition"
                    >
                      <IconGitMerge size={12} className="inline mr-1" />
                      Unir duplicado
                    </button>
                    <button
                      type="button"
                      onClick={() => openMergeModal(bairro, "separar")}
                      className="flex-1 justify-center hover:bg-slate-50 transition"
                    >
                      <IconGitBranch size={12} className="inline mr-1" />
                      Manter separados
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}

        {activeTab === "formulario" && (
          <div className="admin-config-grid">
            {formConfigs.map((config) => (
              <article className="admin-config-card" key={config.title}>
                <div className="admin-config-head">
                  <span>
                    <strong>{config.title}</strong>
                    <small className="text-xs text-slate-500 mt-1 block">{config.description}</small>
                  </span>
                  <IconAdjustments size={18} className="text-blue-500" />
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 flex justify-end">
                  <button type="button" onClick={() => openConfigEditModal(config, true)} className="hover:bg-slate-50 transition">
                    <IconEdit size={12} className="inline mr-1" />
                    Editar
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeTab === "comunicacao" && (
          <div className="admin-config-grid">
            {comunicacaoConfigs.map((config) => (
              <article className="admin-config-card" key={config.title}>
                <div className="admin-config-head">
                  <span>
                    <strong>{config.title}</strong>
                    <small className="text-xs text-slate-500 mt-1 block">{config.description}</small>
                  </span>
                  <IconFileText size={18} className="text-purple-500" />
                </div>
                <div className="mt-3 pt-2 border-t border-slate-100 flex justify-end">
                  <button type="button" onClick={() => openConfigEditModal(config, false)} className="hover:bg-slate-50 transition">
                    <IconEdit size={12} className="inline mr-1" />
                    Editar
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeTab === "auditoria" && (
          <div className="admin-list">
            <div className="flex justify-between items-center px-1 mb-1">
              <span className="text-slate-500 text-xs flex items-center gap-1">
                <IconHistory size={14} />
                Histórico de atividades recentes do sistema
              </span>
              <button
                type="button"
                onClick={() => {
                  setAuditLogs(initialAuditEvents);
                  triggerToast("Histórico de auditoria restaurado", "info");
                }}
                className="text-[10px] px-2 py-1 border border-slate-200 rounded bg-white hover:bg-slate-50 text-slate-500 transition"
              >
                Limpar filtros
              </button>
            </div>
            {auditLogs.map((event, index) => (
              <article className="admin-audit-row flex items-center justify-between py-2.5 px-3 bg-white border border-slate-200 rounded-lg" key={`${event.action}-${index}`}>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-slate-400 bg-slate-50 border border-slate-100 rounded px-1.5 py-0.5">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <strong className="text-slate-700 text-xs font-semibold">{event.action}</strong>
                </div>
                <small className="text-slate-400 text-[10px] font-medium whitespace-nowrap ml-2">{event.time}</small>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* TOAST CONTAINER */}
      <div className="fixed bottom-16 right-4 md:bottom-6 md:right-6 z-[120] flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-2 p-3 rounded-lg border shadow-lg text-xs font-semibold text-white animate-slide-in ${
              toast.type === "success" ? "bg-emerald-600 border-emerald-500" : "bg-blue-600 border-blue-500"
            }`}
          >
            {toast.type === "success" ? <IconCheck size={16} /> : <IconInfoCircle size={16} />}
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
              className="ml-auto text-white/80 hover:text-white"
            >
              <IconX size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* USER FORM MODAL */}
      {activeModal === "user_form" && (
        <UserFormModal
          mode={userModalMode}
          user={selectedUser}
          onClose={() => setActiveModal(null)}
          onSave={(data) => {
            if (userModalMode === "create") {
              onAddUsuario(data);
              addAuditEvent(`Criou usuário ${profileLabels[data.perfil]} - ${data.nome}`);
              triggerToast(`Usuário ${data.nome} criado com sucesso!`);
            } else if (selectedUser) {
              const updated: UsuarioMock = {
                ...selectedUser,
                ...data,
              };
              onUpdateUsuario(updated);
              addAuditEvent(`Editou usuário ${profileLabels[data.perfil]} - ${data.nome}`);
              triggerToast(`Usuário ${data.nome} atualizado!`);
            }
            setActiveModal(null);
          }}
        />
      )}

      {/* CONFIG EDIT MODAL */}
      {activeModal === "config_edit" && selectedConfig && (
        <ConfigEditModal
          config={selectedConfig}
          onClose={() => setActiveModal(null)}
          onSave={(newDesc) => {
            if (selectedConfig.isForm) {
              setFormConfigs((prev) =>
                prev.map((c) => (c.id === selectedConfig.id ? { ...c, description: newDesc } : c))
              );
            } else {
              setComunicacaoConfigs((prev) =>
                prev.map((c) => (c.id === selectedConfig.id ? { ...c, description: newDesc } : c))
              );
            }
            addAuditEvent(`Alterou configuração '${selectedConfig.title}' para: ${newDesc}`);
            triggerToast(`Configuração '${selectedConfig.title}' atualizada!`);
            setActiveModal(null);
          }}
        />
      )}

      {/* MERGE CONFIRM MODAL */}
      {activeModal === "merge_confirm" && selectedBairro && mergeOption && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
          <div className="bg-white border border-slate-200 rounded-lg shadow-xl w-full max-w-sm overflow-hidden flex flex-col animate-scale-in">
            <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <span className="text-xs font-extrabold uppercase text-slate-500 tracking-wider flex items-center gap-1.5">
                {mergeOption === "unir" ? <IconGitMerge size={16} className="text-blue-600" /> : <IconGitBranch size={16} className="text-slate-600" />}
                Confirmar Ação
              </span>
              <button type="button" onClick={() => setActiveModal(null)} className="text-slate-400 hover:text-slate-600">
                <IconX size={16} />
              </button>
            </div>

            <div className="p-4 text-xs text-slate-600 leading-relaxed flex flex-col gap-2">
              {mergeOption === "unir" ? (
                <>
                  <p>Você está consolidando as variações <b>{selectedBairro.similares.join(", ")}</b> sob o nome base <b>{selectedBairro.nomeBase}</b> no município de <b>{selectedBairro.municipio}</b>.</p>
                  <p className="bg-blue-50 border border-blue-100 text-blue-700 p-2 rounded font-medium">
                    Todas as <b>{selectedBairro.ocorrencias}</b> ocorrências associadas serão permanentemente vinculadas a <b>{selectedBairro.nomeBase}</b>.
                  </p>
                </>
              ) : (
                <>
                  <p>Você marcou as variações como bairros distintos. O sistema manterá o nome <b>{selectedBairro.nomeBase}</b> e suas variações separados.</p>
                  <p className="bg-slate-50 border border-slate-100 text-slate-600 p-2 rounded">
                    Esta duplicidade em potencial será ignorada e removida dos alertas pendentes.
                  </p>
                </>
              )}
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-100 flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="px-3 py-1.5 border border-slate-200 rounded text-xs font-bold text-slate-500 bg-white hover:bg-slate-100 hover:text-slate-700 transition"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  setBairros((prev) => prev.filter((b) => !(b.municipio === selectedBairro.municipio && b.nomeBase === selectedBairro.nomeBase)));
                  if (mergeOption === "unir") {
                    addAuditEvent(`Consolidou duplicados do bairro ${selectedBairro.nomeBase} em ${selectedBairro.municipio}`);
                    triggerToast(`Variações unificadas sob o nome '${selectedBairro.nomeBase}'!`);
                  } else {
                    addAuditEvent(`Aprovou variações separadas para o bairro ${selectedBairro.nomeBase} em ${selectedBairro.municipio}`);
                    triggerToast(`Bairros mantidos como separados!`);
                  }
                  setActiveModal(null);
                }}
                className={`px-3 py-1.5 rounded text-xs font-bold text-white transition ${
                  mergeOption === "unir" ? "bg-blue-600 hover:bg-blue-700" : "bg-slate-700 hover:bg-slate-800"
                }`}
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// USER FORM MODAL SUB-COMPONENT
type UserFormModalProps = {
  mode: "create" | "edit" | "vinculos";
  user: UsuarioMock | null;
  onClose: () => void;
  onSave: (data: Omit<UsuarioMock, "id" | "ultimoAcesso">) => void;
};

function UserFormModal({ mode, user, onClose, onSave }: UserFormModalProps) {
  const [activeTab, setActiveTab] = useState<"geral" | "vinculos">(mode === "vinculos" ? "vinculos" : "geral");

  // Form Fields State
  const [nome, setNome] = useState(user ? user.nome : "");
  const [email, setEmail] = useState(user ? user.email : "");
  const [telefone, setTelefone] = useState(user ? user.telefone : "");
  const [perfil, setPerfil] = useState<PerfilUsuario>(user ? user.perfil : "campo");
  const [status, setStatus] = useState<"ativo" | "inativo">(user ? user.status : "ativo");
  const [userCities, setUserCities] = useState<string[]>(user ? user.municipios : []);
  const [userRegionals, setUserRegionals] = useState<string[]>(user ? user.regionais : []);

  const [errors, setErrors] = useState<Record<string, string>>({});

  const availableCities = useMemo(() => cidades.map((c) => c.name), []);
  const availableRegionals = useMemo(() => regionais.map((r) => r.name), []);

  function toggleCity(city: string) {
    setUserCities((prev) =>
      prev.includes(city) ? prev.filter((c) => c !== city) : [...prev, city]
    );
  }

  function toggleRegional(reg: string) {
    setUserRegionals((prev) =>
      prev.includes(reg) ? prev.filter((r) => r !== reg) : [...prev, reg]
    );
  }

  function handleSave() {
    // Basic validation
    const nextErrors: Record<string, string> = {};
    if (!nome.trim()) nextErrors.nome = "Nome é obrigatório";
    if (!email.trim() || !email.includes("@")) nextErrors.email = "Email inválido";
    if (!telefone.trim()) nextErrors.telefone = "Telefone é obrigatório";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setActiveTab("geral");
      return;
    }

    onSave({
      nome: nome.trim(),
      email: email.trim(),
      telefone: telefone.trim(),
      perfil,
      status,
      municipios: userCities,
      regionais: userRegionals,
    });
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
      <div className="bg-white border border-slate-200 rounded-lg shadow-xl w-full max-w-md overflow-hidden flex flex-col animate-scale-in">
        
        {/* Head */}
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h2 className="text-sm font-bold text-slate-800">
              {mode === "create" ? "Criar Novo Usuário" : mode === "vinculos" ? "Vínculos Territoriais" : "Editar Usuário"}
            </h2>
            <small className="text-slate-400 block text-[10px] mt-0.5">Operações de acesso do operador</small>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <IconX size={17} />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex border-b border-slate-100 text-xs bg-white">
          <button
            type="button"
            className={`flex-1 py-2 text-center font-bold transition ${activeTab === "geral" ? "border-b-2 border-blue-500 text-blue-600" : "text-slate-400 hover:text-slate-600"}`}
            onClick={() => setActiveTab("geral")}
          >
            Dados Gerais
          </button>
          <button
            type="button"
            className={`flex-1 py-2 text-center font-bold transition ${activeTab === "vinculos" ? "border-b-2 border-blue-500 text-blue-600" : "text-slate-400 hover:text-slate-600"}`}
            onClick={() => setActiveTab("vinculos")}
          >
            Território ({userCities.length + userRegionals.length})
          </button>
        </div>

        {/* Content */}
        <div className="p-4 max-h-[350px] overflow-y-auto bg-white flex flex-col gap-3">
          {activeTab === "geral" ? (
            <div className="flex flex-col gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-[11px] font-bold text-slate-600">Nome Completo</span>
                <input
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Ex: Carlos Eduardo Silva"
                  className={`w-full min-height-[34px] border rounded-md text-xs px-2.5 py-1.5 outline-none ${errors.nome ? "border-rose-400 bg-rose-50/20" : "border-slate-200"}`}
                />
                {errors.nome && <span className="text-[10px] text-rose-500 font-semibold">{errors.nome}</span>}
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-[11px] font-bold text-slate-600">E-mail Institucional</span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="usuario@caema.ma.gov.br"
                  className={`w-full min-height-[34px] border rounded-md text-xs px-2.5 py-1.5 outline-none ${errors.email ? "border-rose-400 bg-rose-50/20" : "border-slate-200"}`}
                />
                {errors.email && <span className="text-[10px] text-rose-500 font-semibold">{errors.email}</span>}
              </label>

              <div className="grid grid-cols-2 gap-2">
                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-bold text-slate-600">Telefone / Contato</span>
                  <input
                    value={telefone}
                    onChange={(e) => setTelefone(e.target.value)}
                    placeholder="(98) 99999-9999"
                    className={`w-full min-height-[34px] border rounded-md text-xs px-2.5 py-1.5 outline-none ${errors.telefone ? "border-rose-400 bg-rose-50/20" : "border-slate-200"}`}
                  />
                  {errors.telefone && <span className="text-[10px] text-rose-500 font-semibold">{errors.telefone}</span>}
                </label>

                <label className="flex flex-col gap-1">
                  <span className="text-[11px] font-bold text-slate-600">Perfil / Função</span>
                  <select
                    value={perfil}
                    onChange={(e) => setPerfil(e.target.value as PerfilUsuario)}
                    className="w-full min-height-[34px] border border-slate-200 rounded-md text-xs px-2 py-1.5 outline-none bg-white"
                  >
                    {profileOrder.map((role) => (
                      <option value={role} key={role}>{profileLabels[role]}</option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1 mt-1">
                <span className="text-[11px] font-bold text-slate-600">Situação Cadastral</span>
                <div className="flex gap-4 items-center bg-slate-50 border border-slate-200 p-2.5 rounded-md">
                  <label className="flex items-center gap-1.5 cursor-pointer text-xs font-semibold">
                    <input
                      type="radio"
                      name="status"
                      checked={status === "ativo"}
                      onChange={() => setStatus("ativo")}
                      className="accent-blue-600"
                    />
                    <span className="text-emerald-600">Ativo</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer text-xs font-semibold">
                    <input
                      type="radio"
                      name="status"
                      checked={status === "inativo"}
                      onChange={() => setStatus("inativo")}
                      className="accent-blue-600"
                    />
                    <span className="text-rose-500">Inativo</span>
                  </label>
                </div>
              </label>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div>
                <span className="text-[11px] font-bold text-slate-500 block uppercase tracking-wider mb-2 flex items-center gap-1">
                  <IconBuilding size={14} className="text-blue-500" />
                  Regionais Vinculadas
                </span>
                <div className="flex flex-col gap-1.5">
                  {availableRegionals.map((reg) => {
                    const isLinked = userRegionals.includes(reg);
                    return (
                      <button
                        key={reg}
                        type="button"
                        onClick={() => toggleRegional(reg)}
                        className={`flex items-center justify-between text-left text-xs font-semibold p-2 rounded border transition ${
                          isLinked ? "bg-blue-50/50 border-blue-400 text-blue-700" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <span>{reg}</span>
                        {isLinked ? (
                          <span className="text-[9px] font-extrabold uppercase px-1 bg-blue-100 text-blue-700 rounded">Vinculado</span>
                        ) : (
                          <span className="text-[9px] text-slate-400">Clique para vincular</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3">
                <span className="text-[11px] font-bold text-slate-500 block uppercase tracking-wider mb-2 flex items-center gap-1">
                  <IconMapPin size={14} className="text-purple-500" />
                  Municípios Atendidos
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {availableCities.map((city) => {
                    const isLinked = userCities.includes(city);
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() => toggleCity(city)}
                        className={`flex flex-col p-2 text-left rounded border transition ${
                          isLinked ? "bg-purple-50 border-purple-300 text-purple-700" : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <span className="text-xs font-bold">{city}</span>
                        <span className="text-[9px] mt-0.5 opacity-80">{isLinked ? "Clique para remover" : "Clique para vincular"}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 flex gap-2 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 border border-slate-200 rounded text-xs font-bold text-slate-500 bg-white hover:bg-slate-100 hover:text-slate-700 transition"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-1.5 rounded text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition"
          >
            Salvar Alterações
          </button>
        </div>

      </div>
    </div>
  );
}

// CONFIG EDIT MODAL SUB-COMPONENT
type ConfigEditModalProps = {
  config: { id: string; title: string; description: string };
  onClose: () => void;
  onSave: (description: string) => void;
};

function ConfigEditModal({ config, onClose, onSave }: ConfigEditModalProps) {
  const [desc, setDesc] = useState(config.description);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
      <div className="bg-white border border-slate-200 rounded-lg shadow-xl w-full max-w-sm overflow-hidden flex flex-col animate-scale-in">
        
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <div>
            <h2 className="text-sm font-bold text-slate-800">Configurar {config.title}</h2>
            <small className="text-slate-400 block text-[10px] mt-0.5">Modificar opções padrão da plataforma</small>
          </div>
          <button type="button" onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <IconX size={16} />
          </button>
        </div>

        <div className="p-4 bg-white flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="text-[11px] font-bold text-slate-600">Valores ativos (separados por vírgula)</span>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full min-h-[90px] border border-slate-200 rounded-md text-xs px-2.5 py-2 outline-none leading-relaxed focus:border-blue-500 focus:bg-white resize-y"
              placeholder="Digite os valores separados por vírgula..."
            />
          </label>
          <div className="flex gap-2 p-2 bg-slate-50 border border-slate-100 rounded text-[10px] text-slate-500">
            <IconTrash size={15} className="text-slate-400 flex-shrink-0" />
            <span>Remover itens desta lista mudará as opções suspensas nos formulários de criação de ocorrências e notas.</span>
          </div>
        </div>

        <div className="p-3 bg-slate-50 border-t border-slate-100 flex gap-2 justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 border border-slate-200 rounded text-xs font-bold text-slate-500 bg-white hover:bg-slate-100 hover:text-slate-700 transition"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={() => onSave(desc.trim())}
            className="px-4 py-1.5 rounded text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 transition"
            disabled={!desc.trim()}
          >
            Salvar
          </button>
        </div>

      </div>
    </div>
  );
}

// PILLS & CHIPS REUSABLE SUB-COMPONENTS
function ProfilePill({ perfil }: { perfil: PerfilUsuario }) {
  return <span className={`profile-pill ${perfil}`}>{profileLabels[perfil]}</span>;
}

function ChipRow({ values, emptyLabel }: { values: string[]; emptyLabel: string }) {
  if (values.length === 0) return <div className="admin-chip-row muted">{emptyLabel}</div>;

  return (
    <div className="admin-chip-row flex flex-wrap gap-1">
      {values.map((value) => (
        <span key={value} className="bg-slate-100 border border-slate-200/50 text-slate-600 text-[10px] font-bold px-1.5 py-0.5 rounded">
          {value}
        </span>
      ))}
    </div>
  );
}

const profileOrder: PerfilUsuario[] = ["campo", "gerente", "comunicacao", "gestao", "admin"];

const profileLabels: Record<PerfilUsuario, string> = {
  campo: "Campo",
  gerente: "Gerente",
  comunicacao: "ASCOM",
  gestao: "Gestão",
  admin: "Admin",
};
