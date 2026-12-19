import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useParams } from "react-router-dom";
import { api, type Comment, type Post } from "./api";
import PostCard from "./PostCard";

type Full = Post & { comments: Comment[] };

export default function PostPage() {
  const { id } = useParams();
  const [post, setPost] = useState<Full | null>(null);
  const [text, setText] = useState("");
  const [replyTo, setReplyTo] = useState<Comment | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    api<Full>(`/posts/${id}`).then(setPost).catch((e) => setError(e.message));
  }, [id]);
  useEffect(load, [load]);

  async function send(e: FormEvent) {
    e.preventDefault();
    setError("");
    try {
      await api(`/posts/${id}/comments`, "POST", { content: text, parentId: replyTo?.id });
      setText("");
      setReplyTo(null);
      load();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  if (!post) return <p className="error">{error || "Carregando…"}</p>;

  const tree = (parentId: number | null): ReactNode =>
    post.comments.filter((c) => c.parentId === parentId).map((c) => (
      <div key={c.id} className="comment">
        <b>{c.author.name}</b> <small>@{c.author.username}</small>
        <p>{c.content}</p>
        <button className="link" onClick={() => setReplyTo(c)}>Responder</button>
        <div className="replies">{tree(c.id)}</div>
      </div>
    ));

  return (
    <>
      <PostCard post={post} reload={load} />
      <h3>Comentários</h3>
      {tree(null)}
      <form onSubmit={send}>
        {replyTo && (
          <p>Respondendo a @{replyTo.author.username}{" "}
            <button type="button" className="link" onClick={() => setReplyTo(null)}>cancelar</button></p>
        )}
        <textarea rows={3} maxLength={280} placeholder="Escreva um comentário"
          value={text} onChange={(e) => setText(e.target.value)} />
        {error && <p className="error">{error}</p>}
        <button className="primary">Comentar</button>
      </form>
    </>
  );
}
