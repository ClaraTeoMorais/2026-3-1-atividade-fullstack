import { useCallback, useEffect, useState } from "react";
import { api, type Post } from "./api";
import PostCard from "./PostCard";

export default function Feed({ title, path }: { title: string; path: string }) {
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [error, setError] = useState("");
  const load = useCallback(() => {
    api<Post[]>(path).then(setPosts).catch((e) => setError(e.message));
  }, [path]);
  useEffect(load, [load]);

  return (
    <>
      {title && <h2>{title}</h2>}
      {error && <p className="error">{error}</p>}
      {posts?.length === 0 && <p>Nenhuma publicação ainda.</p>}
      {posts?.map((p) => <PostCard key={p.id} post={p} reload={load} />)}
    </>
  );
}
