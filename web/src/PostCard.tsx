import { Link } from "react-router-dom";
import { api, type Post } from "./api";

export default function PostCard({ post, reload }: { post: Post; reload: () => void }) {
  async function rate(stars: number) {
    await api(`/posts/${post.id}/rating`, "PUT", { stars });
    reload();
  }
  return (
    <article className="card">
      <Link to={`/u/${post.author.username}`} className="author">
        <b>{post.author.name}</b> <span>@{post.author.username}</span>
      </Link>
      <p>{post.content}</p>
      <div className="meta">
        <span className="stars">
          {[1, 2, 3].map((n) => (
            <button key={n} className={n <= post.myStars ? "on" : ""} onClick={() => rate(n)}
              aria-label={`${n} estrela(s)`}>★</button>
          ))}
        </span>
        <small>{post.ratingCount ? post.average.toFixed(1) : "–"} ({post.ratingCount})</small>
        <Link to={`/post/${post.id}`}>💬 {post.commentCount}</Link>
        <small>{new Date(post.createdAt).toLocaleString("pt-BR")}</small>
      </div>
    </article>
  );
}
