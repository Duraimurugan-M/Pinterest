import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "../../services/authService";
import { useAuthStore } from "../../store/authStore";
import { FiHome, FiLogOut, FiPlus, FiSearch, FiUser } from "../../utils/icons";
import Button from "../common/Button";
import ThemeToggle from "../common/ThemeToggle";

const navClass = ({ isActive }) =>
  `grid h-10 w-10 place-items-center rounded-lg transition ${isActive ? "bg-ink text-white dark:bg-white dark:text-ink" : "hover:bg-black/5 dark:hover:bg-white/10"}`;

export default function Navbar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const queryClient = useQueryClient();
  const { user, clearUser } = useAuthStore();
  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      clearUser();
      queryClient.clear();
      navigate("/login");
    },
  });

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 glass dark:border-white/10">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <button className="flex items-center gap-2 font-semibold" onClick={() => navigate("/")}>
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-berry text-white shadow-glow">P</span>
          <span className="hidden sm:inline">Pinboard Studio</span>
        </button>
        <form
          className="mx-4 hidden h-10 max-w-sm flex-1 items-center gap-2 rounded-lg bg-zinc-100 px-3 dark:bg-white/10 md:flex"
          onSubmit={(event) => {
            event.preventDefault();
            navigate(`/?q=${encodeURIComponent(query)}`);
          }}
        >
          <FiSearch className="text-zinc-400" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search ideas" className="w-full bg-transparent text-sm outline-none" />
        </form>
        <nav className="flex items-center gap-1">
          <NavLink className={navClass} to="/" aria-label="Home"><FiHome /></NavLink>
          {user && <NavLink className={navClass} to="/upload" aria-label="Upload"><FiPlus /></NavLink>}
          {user && <NavLink className={navClass} to="/profile" aria-label="Profile"><FiUser /></NavLink>}
          <ThemeToggle />
          {user ? (
            <Button variant="ghost" className="h-10 w-10 p-0" onClick={() => logoutMutation.mutate()} aria-label="Logout"><FiLogOut /></Button>
          ) : (
            <Button className="h-10" onClick={() => navigate("/login")}>Sign in</Button>
          )}
        </nav>
      </div>
    </header>
  );
}
