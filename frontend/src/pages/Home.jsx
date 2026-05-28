import { useInfiniteQuery } from "@tanstack/react-query";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageTransition from "../components/common/PageTransition";
import MasonryFeed from "../components/feed/MasonryFeed";
import SearchBar from "../components/feed/SearchBar";
import { useDebounce } from "../hooks/useDebounce";
import { postService } from "../services/postService";

const HeroScene = lazy(() => import("../components/feed/HeroScene"));

export default function Home() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState("All");
  const [tag, setTag] = useState("");
  const debouncedSearch = useDebounce(search);
  const debouncedTag = useDebounce(tag);
  const isSearching = debouncedSearch.trim().length > 0;

  useEffect(() => {
    setSearch(searchParams.get("q") || "");
  }, [searchParams]);

  const query = useInfiniteQuery({
    queryKey: [isSearching ? "post-search" : "posts", { search: debouncedSearch, category, tag: debouncedTag }],
    queryFn: isSearching ? postService.search : postService.list,
    getNextPageParam: (lastPage) => (lastPage.pagination.hasMore ? lastPage.pagination.page + 1 : undefined),
    staleTime: 1000 * 60,
  });

  const posts = useMemo(() => query.data?.pages.flatMap((page) => page.posts) || [], [query.data]);

  return (
    <PageTransition>
      <section className="relative overflow-hidden border-b border-zinc-200 dark:border-white/10">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
        <div className="mx-auto max-w-7xl px-4 py-12 md:py-16">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-semibold tracking-normal md:text-6xl">Pinboard Studio</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-300">
              A polished visual workspace for discovering, collecting, and sharing premium creative references.
            </p>
          </div>
          <div className="mt-8 max-w-4xl">
            <SearchBar search={search} setSearch={setSearch} category={category} setCategory={setCategory} tag={tag} setTag={setTag} />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-8">
        <MasonryFeed
          posts={posts}
          isLoading={query.isLoading}
          hasMore={query.hasNextPage}
          isFetching={query.isFetchingNextPage}
          fetchNextPage={query.fetchNextPage}
        />
      </section>
    </PageTransition>
  );
}
