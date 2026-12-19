import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "./api";

export default function NewPost() {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate();
  async function submit(e: FormEvent) {
    e.preventDefault();
    try {
      await api("/posts", "POST", { content: text });
      nav("/mine");
    } catch (err) {
      setError((err as Error).message);
    }
  }
  return (
    <>
      <h2>Nova publicação</h2>
      <form onSubmit={submit}>
        <textarea rows={5} maxLength={280} placeholder="O que está acontecendo?"
          value={text} onChange={(e) => setText(e.target.value)} />
        <small>{text.length}/280</small>
        {error && <p className="error">{error}</p>}
        <p><button className="primary">Publicar</button></p>
      </form>
    </>
  );
}
