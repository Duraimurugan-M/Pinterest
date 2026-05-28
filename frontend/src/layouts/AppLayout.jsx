import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import { useLenis } from "../hooks/useLenis";

export default function AppLayout() {
  useLenis();

  return (
    <div className="min-h-screen bg-slate-50 text-ink dark:bg-zinc-950 dark:text-zinc-50">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
