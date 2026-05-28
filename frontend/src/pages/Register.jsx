import { useMutation } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import PageTransition from "../components/common/PageTransition";
import { authService } from "../services/authService";
import { useAuthStore } from "../store/authStore";

export default function Register() {
  const navigate = useNavigate();
  const setUser = useAuthStore((state) => state.setUser);
  const mutation = useMutation({
    mutationFn: authService.register,
    onSuccess: (data) => {
      setUser(data.user);
      toast.success("Account created");
      navigate("/");
    },
  });

  const onSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    mutation.mutate({ username: form.get("username"), email: form.get("email"), password: form.get("password") });
  };

  return (
    <PageTransition>
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-md place-items-center px-4 py-10">
        <form onSubmit={onSubmit} className="w-full rounded-lg border border-zinc-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
          <h1 className="text-2xl font-semibold">Create your studio</h1>
          <p className="mt-2 text-sm text-zinc-500">Start collecting the visual direction behind your best work.</p>
          <div className="mt-6 space-y-4">
            <Input label="Username" name="username" required placeholder="creativepilot" />
            <Input label="Email" name="email" type="email" required placeholder="you@example.com" />
            <Input label="Password" name="password" type="password" required minLength={6} placeholder="At least 6 characters" />
          </div>
          <Button type="submit" className="mt-6 w-full" disabled={mutation.isPending}>{mutation.isPending ? "Creating..." : "Create account"}</Button>
          <p className="mt-4 text-center text-sm text-zinc-500">Already have an account? <Link className="font-semibold text-berry" to="/login">Sign in</Link></p>
        </form>
      </section>
    </PageTransition>
  );
}
