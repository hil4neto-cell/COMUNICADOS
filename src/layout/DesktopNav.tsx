import { BarChart3, LayoutDashboard, Megaphone, Settings, UsersRound } from "lucide-react";
import type { ViewId } from "../types/domain";
import caemaLogo from "../../Public/logos/CAEMA.png";

export type NavItem = {
  id: ViewId;
  label: string;
  shortLabel: string;
  Icon: typeof LayoutDashboard;
};

export const navItems: NavItem[] = [
  { id: "campo", label: "Campo", shortLabel: "Campo", Icon: UsersRound },
  { id: "gerente", label: "Gerente", shortLabel: "Gerente", Icon: LayoutDashboard },
  { id: "comunicacao", label: "Comunicação", shortLabel: "Comunicação", Icon: Megaphone },
  { id: "gestao", label: "Gestão", shortLabel: "Gestão", Icon: BarChart3 },
  { id: "admin", label: "Admin", shortLabel: "Admin", Icon: Settings },
];

type DesktopNavProps = {
  activeView: ViewId;
  allowedViews: ViewId[];
  onNavigate: (view: ViewId) => void;
};

export function DesktopNav({ activeView, allowedViews, onNavigate }: DesktopNavProps) {
  const visibleItems = navItems.filter((item) => allowedViews.includes(item.id));

  return (
    <aside className="desktop-nav" aria-label="Navegação principal">
      <div className="desktop-brand">
        <img src={caemaLogo} alt="CAEMA" />
      </div>

      <nav className="desktop-nav-list">
        {visibleItems.map(({ id, label, Icon }) => (
          <button
            className={activeView === id ? "desktop-nav-link active" : "desktop-nav-link"}
            type="button"
            onClick={() => onNavigate(id)}
            key={id}
          >
            <Icon size={20} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}
