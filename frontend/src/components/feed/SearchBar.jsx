import { CATEGORIES } from "../../constants/categories";
import { FiChevronDown, FiSearch, FiTag } from "../../utils/icons";

export default function SearchBar({ search, setSearch, category, setCategory, tag, setTag }) {
  return (
    <div className="grid gap-3 rounded-lg border border-zinc-200 bg-white p-2 shadow-soft dark:border-white/10 dark:bg-white/5 md:grid-cols-[1fr_180px_170px]">
      <label className="flex h-12 items-center gap-3 rounded-lg bg-zinc-50 px-4 dark:bg-zinc-950">
        <FiSearch className="text-zinc-400" />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search visual ideas, tags, moods"
          className="w-full bg-transparent text-sm outline-none"
        />
      </label>
      <label className="relative flex h-12 items-center rounded-lg bg-zinc-50 px-4 dark:bg-zinc-950">
        <select value={category} onChange={(event) => setCategory(event.target.value)} className="w-full appearance-none bg-transparent text-sm text-zinc-900 outline-none dark:text-white">
          {CATEGORIES.map((item) => <option className="bg-white text-zinc-900" key={item}>{item}</option>)}
        </select>
        <FiChevronDown className="pointer-events-none absolute right-4 text-zinc-400" />
      </label>
      <label className="flex h-12 items-center gap-3 rounded-lg bg-zinc-50 px-4 dark:bg-zinc-950">
        <FiTag className="text-zinc-400" />
        <input
          value={tag}
          onChange={(event) => setTag(event.target.value)}
          placeholder="Tag"
          className="w-full bg-transparent text-sm outline-none"
        />
      </label>
    </div>
  );
}
