import { useState, type FormEvent } from "react";
import Feed from "./Feed";

export default function Search() {
  const [q, setQ] = useState("");
  const [term, setTerm] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    setTerm(q.trim());
  }
  return (
    <>
      <h2>Buscar</h2>
      <form onSubmit={submit} className="row">
        <input placeholder="Pesquisar publicações" value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="primary">Buscar</button>
      </form>
      {term && <Feed key={term} title="" path={`/posts?q=${encodeURIComponent(term)}`} />}
    </>
  );
}
