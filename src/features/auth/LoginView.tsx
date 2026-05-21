import { LockKeyhole, LogIn } from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";
import type { PerfilUsuario } from "../../types/domain";
import caemaLogo from "../../../Public/logos/CAEMA.png";

type LoginViewProps = {
  onLogin: (perfil: PerfilUsuario) => void;
};

export function LoginView({ onLogin }: LoginViewProps) {
  const [email, setEmail] = useState("admin");

  function submitLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onLogin(resolveMockProfile(email));
  }

  return (
    <main className="login-shell">
      <section className="login-panel" aria-label="Login">
        <img className="login-logo" src={caemaLogo} alt="CAEMA" />

        <div className="login-title">
          <span>COMUNICADOS</span>
          <h1>Acesso</h1>
        </div>

        <form className="login-form" onSubmit={submitLogin}>
          <label>
            <span>E-mail</span>
            <input value={email} onChange={(event) => setEmail(event.target.value)} type="text" autoComplete="username" />
          </label>

          <label>
            <span>Senha</span>
            <div className="login-password-control">
              <LockKeyhole size={15} />
              <input type="password" defaultValue="123456" autoComplete="current-password" />
            </div>
          </label>

          <button type="submit">
            <LogIn size={16} />
            Entrar
          </button>
        </form>
      </section>
    </main>
  );
}

function resolveMockProfile(value: string): PerfilUsuario {
  const normalizedValue = value.trim().toLowerCase();
  const loginKey = normalizedValue.includes("@") ? normalizedValue.split("@")[0] : normalizedValue;

  if (loginKey === "campo") return "campo";
  if (loginKey === "gerente") return "gerente";
  if (loginKey === "ascom" || loginKey === "comunicacao" || loginKey === "comunicação") return "comunicacao";
  if (loginKey === "gestao" || loginKey === "gestão") return "gestao";

  return "admin";
}
