import { useEffect, useRef } from "react";
import Loader from "./Loader";

export default function InfiniteLoader({ hasMore, isFetching, onLoadMore }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || !hasMore) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isFetching) onLoadMore();
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasMore, isFetching, onLoadMore]);

  return <div ref={ref}>{isFetching && <Loader label="Loading more ideas" />}</div>;
}
