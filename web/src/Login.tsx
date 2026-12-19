import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { api, setSession, type User } from "./api";

export default function Login() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      const body = mode === "login" ? { username, password } : { username, password, name };
      const r = await api<{ token: string; user: User }>(`/auth/${mode}`, "POST", body);
      setSession(r.token, r.user);
      nav("/");
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <div className="app">
      <header><a>diatinf x</a></header>
      <main>
        <h2>{mode === "login" ? "Entrar" : "Criar conta"}</h2>
        <form onSubmit={submit}>
          {mode === "register" && (
            <input placeholder="Nome" value={name} onChange={(e) => setName(e.target.value)} />
          )}
          <input placeholder="Usuário" value={username} onChange={(e) => setUsername(e.target.value)} />
          <input type="password" placeholder="Senha" value={password} onChange={(e) => setPassword(e.target.value)} />
          {mode === "register" && (
            <small>Usuário: 3 a 20 letras, números ou _. Senha: mínimo 6 caracteres.</small>
          )}
          {error && <p className="error">{error}</p>}
          <p><button className="primary">{mode === "login" ? "Entrar" : "Cadastrar"}</button></p>
        </form>
        <button className="link" onClick={() => setMode(mode === "login" ? "register" : "login")}>
          {mode === "login" ? "Não tem conta? Cadastre-se" : "Já tem conta? Entrar"}
        </button>
      </main>
    </div>
  );
}
