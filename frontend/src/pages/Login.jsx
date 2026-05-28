import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import PageTransition from "../components/common/PageTransition";
import { authService } from "../services/authService";
import { useAuthStore } from "../store/authStore";

export default function Login() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const setUser = useAuthStore((state) => state.setUser);
  const mutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      setUser(data.user);
      queryClient.invalidateQueries({ queryKey: ["me"] });
      toast.success("Signed in");
      navigate("/");
    },
  });

  const onSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    mutation.mutate({ email: form.get("email"), password: form.get("password") });
  };

  return (
    <PageTransition>
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-md place-items-center px-4 py-10">
        <form onSubmit={onSubmit} className="w-full rounded-lg border border-zinc-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
          <h1 className="text-2xl font-semibold">Welcome back</h1>
          <p className="mt-2 text-sm text-zinc-500">Sign in to save ideas and publish new boards.</p>
          <div className="mt-6 space-y-4">
            <Input label="Email" name="email" type="email" required placeholder="you@example.com" />
            <Input label="Password" name="password" type="password" required placeholder="••••••••" />
          </div>
          <Button type="submit" className="mt-6 w-full" disabled={mutation.isPending}>{mutation.isPending ? "Signing in..." : "Sign in"}</Button>
          <p className="mt-4 text-center text-sm text-zinc-500">New here? <Link className="font-semibold text-berry" to="/register">Create account</Link></p>
        </form>
      </section>
    </PageTransition>
  );
}
