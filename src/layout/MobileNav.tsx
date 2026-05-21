import { Bell, ClipboardList, LayoutDashboard, Megaphone, Plus, UserRound } from "lucide-react";
import type { PerfilUsuario, ViewId, QueueFilter } from "../types/domain";
import { navItems } from "./DesktopNav";

type MobileNavProps = {
  activeView: ViewId;
  allowedViews: ViewId[];
  perfilAtual: PerfilUsuario;
  onNavigate: (view: ViewId, ascomFilter?: QueueFilter) => void;
};

type RoleNavItem = {
  id: ViewId;
  label: string;
  ariaLabel?: string;
  Icon: typeof LayoutDashboard;
  primary?: boolean;
  iconOnly?: boolean;
  ascomFilter?: QueueFilter;
};

export function MobileNav({ activeView, allowedViews, perfilAtual, onNavigate }: MobileNavProps) {
  if (perfilAtual !== "admin") {
    const roleItems = getRoleNavItems(perfilAtual).filter((item) => allowedViews.includes(item.id));

    return (
      <nav className="mobile-bottom-nav role-menu" aria-label="Navegacao mobile">
        {roleItems.map(({ id, label, ariaLabel, Icon, primary, iconOnly, ascomFilter }) => {
          const isActive = activeView === id && !(perfilAtual === "comunicacao" && primary);

          return (
            <button
              className={`${isActive ? "active" : ""}${primary ? " nav-primary-action" : ""}`}
              type="button"
              aria-label={ariaLabel || label}
              onClick={() => onNavigate(id, ascomFilter)}
              key={`${id}-${label}`}
            >
              <Icon size={primary ? 23 : 20} />
              {iconOnly ? null : <span>{label}</span>}
            </button>
          );
        })}
      </nav>
    );
  }

  const visibleItems = navItems.filter((item) => allowedViews.includes(item.id));

  return (
    <nav className="mobile-bottom-nav" aria-label="Navegacao mobile">
      {visibleItems.map(({ id, shortLabel, Icon }) => (
        <button className={activeView === id ? "active" : ""} type="button" onClick={() => onNavigate(id)} key={id}>
          <Icon size={20} />
          <span>{shortLabel}</span>
        </button>
      ))}
    </nav>
  );
}

function getRoleNavItems(perfil: PerfilUsuario): RoleNavItem[] {
  if (perfil === "gerente") {
    return [
      { id: "gerente", label: "Gerência", Icon: LayoutDashboard },
      { id: "solicitar", label: "Solicitar", ariaLabel: "Novo comunicado", Icon: Plus, primary: true, iconOnly: true },
      { id: "perfil", label: "Perfil", Icon: UserRound },
    ];
  }

  if (perfil === "gestao") {
    return [
      { id: "gestao", label: "Gerências", Icon: LayoutDashboard },
      { id: "solicitar", label: "Solicitar", ariaLabel: "Novo comunicado", Icon: Plus, primary: true, iconOnly: true },
      { id: "perfil", label: "Perfil", Icon: UserRound },
    ];
  }

  if (perfil === "comunicacao") {
    return [
      { id: "comunicacao", label: "Comunicados", Icon: Megaphone },
      { id: "comunicacao", label: "Pendentes", ariaLabel: "Ver pendentes da ASCOM", Icon: Bell, primary: true, ascomFilter: "pendente" },
      { id: "perfil", label: "Perfil", Icon: UserRound },
    ];
  }

  return [
    { id: "campo", label: "Ocorrências", Icon: ClipboardList },
    { id: "solicitar", label: "Solicitar", ariaLabel: "Novo comunicado", Icon: Plus, primary: true, iconOnly: true },
    { id: "perfil", label: "Perfil", Icon: UserRound },
  ];
}
