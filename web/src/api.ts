export type User = { id: number; username: string; name: string; bio: string | null };
export type Post = {
  id: number; content: string; createdAt: string; author: User;
  commentCount: number; ratingCount: number; average: number; myStars: number;
};
export type Comment = {
  id: number; content: string; createdAt: string; author: User; parentId: number | null;
};

export const getToken = () => localStorage.getItem("token");
export const getMe = (): User | null => {
  const s = localStorage.getItem("me");
  return s ? JSON.parse(s) : null;
};
export const setSession = (token: string, user: User) => {
  localStorage.setItem("token", token);
  localStorage.setItem("me", JSON.stringify(user));
};
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("me");
};

export async function api<T = any>(path: string, method = "GET", body?: unknown): Promise<T> {
  const token = getToken();
  const res = await fetch("/api" + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (res.status === 401 && token) {
    logout();
    location.href = "/login";
  }
  const data = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.error ?? "Erro");
  return data as T;
}
