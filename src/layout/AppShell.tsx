import type { ReactNode } from "react";
import type { PerfilUsuario, ViewId } from "../types/domain";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";

type AppShellProps = {
  activeView: ViewId;
  allowedViews: ViewId[];
  perfilAtual: PerfilUsuario;
  onNavigate: (view: ViewId) => void;
  children: ReactNode;
};

export function AppShell({ activeView, allowedViews, perfilAtual, onNavigate, children }: AppShellProps) {
  const isAdmin = perfilAtual === "admin";

  return (
    <div className={isAdmin ? "stitch-app admin-shell" : "stitch-app role-shell"}>
      {isAdmin ? <DesktopNav activeView={activeView} allowedViews={allowedViews} onNavigate={onNavigate} /> : null}
      <main className="main-canvas" id="inicio">{children}</main>
      <MobileNav activeView={activeView} allowedViews={allowedViews} perfilAtual={perfilAtual} onNavigate={onNavigate} />
    </div>
  );
}
