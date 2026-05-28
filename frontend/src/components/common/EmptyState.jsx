import Button from "./Button";

export default function EmptyState({ icon, title, description, action, onAction }) {
  return (
    <div className="mx-auto grid max-w-md place-items-center rounded-lg border border-dashed border-zinc-200 bg-white/70 px-6 py-12 text-center dark:border-white/10 dark:bg-white/5">
      <div className="mb-4 grid h-12 w-12 place-items-center rounded-lg bg-zinc-100 text-xl dark:bg-white/10">{icon}</div>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-zinc-500">{description}</p>
      {action && (
        <Button className="mt-5" onClick={onAction}>
          {action}
        </Button>
      )}
    </div>
  );
}
