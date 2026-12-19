import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api, getMe, getToken, logout, setSession, type User } from "./api";
import Feed from "./Feed";

export default function Profile() {
  const { username } = useParams();
  const me = getMe();
  const target = username ?? me?.username ?? "";
  const isMe = target === me?.username;
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  useEffect(() => {
    api<User>(`/users/${target}`).then((u) => {
      setUser(u);
      setName(u.name);
      setBio(u.bio ?? "");
    }).catch((e) => setMsg(e.message));
  }, [target]);

  async function save(e: FormEvent) {
    e.preventDefault();
    try {
      const u = await api<User>("/me", "PUT", { name, bio });
      setSession(getToken()!, u);
      setUser(u);
      setMsg("Perfil salvo!");
    } catch (err) {
      setMsg((err as Error).message);
    }
  }

  if (!user) return <p className="error">{msg || "Carregando…"}</p>;

  return (
    <>
      <h2>{user.name} <small>@{user.username}</small></h2>
      {isMe ? (
        <form onSubmit={save}>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nome" />
          <textarea rows={2} maxLength={160} value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Bio" />
          {msg && <p>{msg}</p>}
          <button className="primary">Salvar</button>{" "}
          <button type="button" className="link" onClick={() => { logout(); nav("/login"); }}>Sair</button>
        </form>
      ) : (
        <p>{user.bio}</p>
      )}
      <Feed key={target} title="Publicações" path={`/posts?author=${target}`} />
    </>
  );
}
