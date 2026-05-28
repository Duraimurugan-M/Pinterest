import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import Loader from "../components/common/Loader";
import PageTransition from "../components/common/PageTransition";
import PostCard from "../components/feed/PostCard";
import { postService } from "../services/postService";
import { useAuthStore } from "../store/authStore";
import { FiBookmark, FiHeart, FiImage, FiSend } from "../utils/icons";
import { getImageUrl } from "../utils/images";

export default function PostDetails() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const { data, isLoading } = useQuery({ queryKey: ["post", id], queryFn: () => postService.getById(id) });
  const post = data?.post;
  const relatedQuery = useQuery({
    queryKey: ["related-posts", post?.category, id],
    queryFn: () => postService.related({ category: post.category, exclude: id }),
    enabled: Boolean(post?.category),
    staleTime: 1000 * 60,
  });
  const liked = post?.likes?.some((item) => String(item) === user?._id);
  const saved = user?.savedPosts?.some((item) => String(item) === id);
  const likeMutation = useMutation({
    mutationFn: () => postService.like(id),
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ["post", id] });
      const previous = queryClient.getQueryData(["post", id]);
      queryClient.setQueryData(["post", id], (current) => {
        if (!current?.post || !user) return current;
        const hasLiked = current.post.likes?.some((item) => String(item) === user._id);
        return {
          ...current,
          post: {
            ...current.post,
            likes: hasLiked ? current.post.likes.filter((item) => String(item) !== user._id) : [...(current.post.likes || []), user._id],
          },
        };
      });
      return { previous };
    },
    onError: (_error, _variables, context) => queryClient.setQueryData(["post", id], context?.previous),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["post", id] }),
  });
  const saveMutation = useMutation({
    mutationFn: () => postService.save(id),
    onSuccess: (data) => {
      queryClient.setQueryData(["me"], { success: true, user: data.user });
    },
  });
  const commentMutation = useMutation({ mutationFn: (text) => postService.comment(id, text), onSuccess: () => queryClient.invalidateQueries({ queryKey: ["post", id] }) });

  const onComment = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = form.get("text");
    if (text) commentMutation.mutate(text);
    event.currentTarget.reset();
  };

  if (isLoading) return <Loader label="Opening pin" />;
  if (!post) return <EmptyState icon={<FiImage />} title="Pin not found" description="This post may have been removed." />;

  return (
    <PageTransition>
      <section className="mx-auto grid max-w-6xl gap-6 px-4 py-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-hidden rounded-lg bg-zinc-100 shadow-soft dark:bg-white/5">
          <img src={getImageUrl(post.image?.url)} alt={post.title} className="w-full object-cover" />
        </div>
        <aside className="space-y-5">
          <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between gap-3">
              <span className="rounded-lg bg-zinc-100 px-3 py-1 text-xs font-semibold dark:bg-white/10">{post.category}</span>
              {user ? (
                <div className="flex gap-2">
                  <Button variant={liked ? "danger" : "soft"} className="h-10 w-10 p-0" onClick={() => likeMutation.mutate()}><FiHeart /></Button>
                  <Button variant={saved ? "primary" : "soft"} className="h-10 w-10 p-0" onClick={() => saveMutation.mutate()}><FiBookmark /></Button>
                </div>
              ) : <Link className="text-sm font-semibold text-berry" to="/login">Sign in</Link>}
            </div>
            <h1 className="mt-5 text-3xl font-semibold">{post.title}</h1>
            <p className="mt-3 leading-7 text-zinc-600 dark:text-zinc-300">{post.description || "No description yet."}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {post.tags?.map((tag) => <span className="rounded-lg bg-zinc-100 px-3 py-1 text-xs dark:bg-white/10" key={tag}>#{tag}</span>)}
            </div>
            <div className="mt-6 text-sm text-zinc-500">Published by @{post.createdBy?.username}</div>
            <div className="mt-2 text-sm text-zinc-500">{post.likes?.length || 0} likes</div>
          </div>
          <div className="rounded-lg border border-zinc-200 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/5">
            <h2 className="font-semibold">Comments</h2>
            <div className="mt-4 space-y-3">
              {post.comments?.map((comment) => (
                <div className="rounded-lg bg-zinc-50 p-3 text-sm dark:bg-zinc-950" key={comment._id}>
                  <span className="font-semibold">@{comment.createdBy?.username}</span>
                  <p className="mt-1 text-zinc-600 dark:text-zinc-300">{comment.text}</p>
                </div>
              ))}
            </div>
            {user && (
              <form onSubmit={onComment} className="mt-4 flex gap-2">
                <input name="text" placeholder="Add a comment" className="h-11 flex-1 rounded-lg border border-zinc-200 bg-white px-3 text-sm outline-none dark:border-white/10 dark:bg-white/5" />
                <Button type="submit" className="h-11 w-11 p-0"><FiSend /></Button>
              </form>
            )}
          </div>
        </aside>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="mb-4 text-xl font-semibold">Related ideas</h2>
        {relatedQuery.isLoading ? (
          <Loader label="Finding related pins" />
        ) : relatedQuery.data?.posts?.length ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedQuery.data.posts.map((relatedPost) => <PostCard post={relatedPost} key={relatedPost._id} />)}
          </div>
        ) : (
          <EmptyState icon={<FiImage />} title="No related pins yet" description="More ideas will appear as the library grows." />
        )}
      </section>
    </PageTransition>
  );
}
