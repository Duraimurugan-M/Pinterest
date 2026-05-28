export default function Loader({ label = "Loading" }) {
  return (
    <div className="grid min-h-40 place-items-center">
      <div className="flex items-center gap-3 text-sm text-zinc-500">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-300 border-t-berry" />
        {label}
      </div>
    </div>
  );
}
