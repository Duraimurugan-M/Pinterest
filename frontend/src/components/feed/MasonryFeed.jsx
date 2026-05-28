import Masonry from "react-masonry-css";
import EmptyState from "../common/EmptyState";
import InfiniteLoader from "../common/InfiniteLoader";
import Skeleton from "../common/Skeleton";
import PostCard from "./PostCard";
import { FiImage } from "../../utils/icons";

const breakpointColumnsObj = { default: 5, 1280: 4, 1024: 3, 640: 2, 420: 1 };

export default function MasonryFeed({ posts, isLoading, hasMore, isFetching, fetchNextPage }) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {Array.from({ length: 12 }).map((_, index) => <Skeleton key={index} className={index % 3 === 0 ? "h-72" : "h-52"} />)}
      </div>
    );
  }

  if (!posts.length) {
    return <EmptyState icon={<FiImage />} title="No ideas found" description="Try a different search or category filter." />;
  }

  return (
    <>
      <Masonry breakpointCols={breakpointColumnsObj} className="masonry-grid" columnClassName="masonry-column">
        {posts.map((post) => <PostCard key={post._id} post={post} />)}
      </Masonry>
      <InfiniteLoader hasMore={hasMore} isFetching={isFetching} onLoadMore={fetchNextPage} />
    </>
  );
}
