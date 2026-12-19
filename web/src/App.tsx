import { Link, Navigate, NavLink, Outlet, Route, Routes } from "react-router-dom";
import { getToken } from "./api";
import Feed from "./Feed";
import Login from "./Login";
import NewPost from "./NewPost";
import PostPage from "./PostPage";
import Profile from "./Profile";
import Search from "./Search";

function Layout() {
  if (!getToken()) return <Navigate to="/login" replace />;
  return (
    <div className="app">
      <header><Link to="/">diatinf x</Link></header>
      <main><Outlet /></main>
      <nav>
        <NavLink to="/" end>Início</NavLink>
        <NavLink to="/search">Buscar</NavLink>
        <NavLink to="/new" className="new">+ Postar</NavLink>
        <NavLink to="/mine">Minhas</NavLink>
        <NavLink to="/profile">Perfil</NavLink>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<Layout />}>
        <Route index element={<Feed key="home" title="Início" path="/posts?others=1" />} />
        <Route path="mine" element={<MineFeed />} />
        <Route path="search" element={<Search />} />
        <Route path="new" element={<NewPost />} />
        <Route path="post/:id" element={<PostPage />} />
        <Route path="profile" element={<Profile />} />
        <Route path="u/:username" element={<Profile />} />
      </Route>
    </Routes>
  );
}

import { getMe } from "./api";
function MineFeed() {
  const me = getMe();
  return <Feed key="mine" title="Minhas publicações" path={`/posts?author=${me?.username}`} />;
}
