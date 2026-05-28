import { cn } from "../../utils/cn";

export default function Input({ label, className, ...props }) {
  return (
    <label className="block space-y-2">
      {label && <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</span>}
      <input
        className={cn(
          "h-11 w-full rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none transition placeholder:text-zinc-400 focus:border-ink focus:ring-4 focus:ring-zinc-900/10 dark:border-white/10 dark:bg-white/5 dark:focus:border-white",
          className
        )}
        {...props}
      />
    </label>
  );
}
