import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";
import Input from "../components/common/Input";
import Modal from "../components/common/Modal";
import PageTransition from "../components/common/PageTransition";
import Skeleton from "../components/common/Skeleton";
import PostCard from "../components/feed/PostCard";
import { userService } from "../services/userService";
import { useAuthStore } from "../store/authStore";
import { FiEdit3, FiGrid, FiImage, FiUser } from "../utils/icons";

const tabs = [
  { key: "uploaded", label: "Created" },
  { key: "saved", label: "Saved" },
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState("uploaded");
  const [editing, setEditing] = useState(false);
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const queryClient = useQueryClient();

  const libraryQuery = useQuery({
    queryKey: ["my-library"],
    queryFn: userService.library,
    enabled: Boolean(user),
    staleTime: 1000 * 60,
  });

  const updateMutation = useMutation({
    mutationFn: userService.updateMe,
    onSuccess: (data) => {
      setUser(data.user);
      queryClient.invalidateQueries({ queryKey: ["me"] });
      setEditing(false);
      toast.success("Profile updated");
    },
  });

  const posts = useMemo(() => {
    if (activeTab === "saved") return libraryQuery.data?.savedPosts || [];
    return libraryQuery.data?.uploadedPosts || [];
  }, [activeTab, libraryQuery.data]);

  const onUpdate = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    updateMutation.mutate({
      username: form.get("username"),
      bio: form.get("bio"),
      avatar: form.get("avatar"),
    });
  };

  if (!user) {
    return <EmptyState icon={<FiUser />} title="Profile locked" description="Sign in to view your saved pins and account details." action="Sign in" onAction={() => (window.location.href = "/login")} />;
  }

  return (
    <PageTransition>
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="rounded-lg border border-zinc-200 bg-white p-6 shadow-soft dark:border-white/10 dark:bg-white/5">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              {user.avatar ? (
                <img src={user.avatar} alt={user.username} className="h-20 w-20 rounded-lg object-cover" />
              ) : (
                <div className="grid h-20 w-20 place-items-center rounded-lg bg-berry text-3xl font-semibold text-white shadow-glow">{user.username?.[0]?.toUpperCase()}</div>
              )}
              <div>
                <h1 className="text-3xl font-semibold">@{user.username}</h1>
                <p className="mt-1 max-w-xl text-sm leading-6 text-zinc-500">{user.bio || "Curating a sharper visual library."}</p>
              </div>
            </div>
            <Button variant="soft" onClick={() => setEditing(true)}><FiEdit3 /> Edit profile</Button>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ["Created", libraryQuery.data?.stats?.uploaded || 0],
              ["Saved", libraryQuery.data?.stats?.saved || 0],
              ["Liked", libraryQuery.data?.stats?.liked || 0],
            ].map(([label, value]) => (
              <div className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-950" key={label}>
                <div className="text-2xl font-semibold">{value}</div>
                <div className="text-sm text-zinc-500">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-between gap-3">
          <div className="flex rounded-lg border border-zinc-200 bg-white p-1 dark:border-white/10 dark:bg-white/5">
            {tabs.map((tab) => (
              <button
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${activeTab === tab.key ? "bg-ink text-white dark:bg-white dark:text-ink" : "text-zinc-500"}`}
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <Link className="hidden text-sm font-semibold text-berry sm:inline-flex" to="/upload">Publish a new pin</Link>
        </div>

        <div className="mt-6">
          {libraryQuery.isLoading ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => <Skeleton className={index % 2 ? "h-64" : "h-48"} key={index} />)}
            </div>
          ) : posts.length ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {posts.map((post) => <PostCard post={post} key={post._id} />)}
            </div>
          ) : (
            <EmptyState icon={activeTab === "saved" ? <FiImage /> : <FiGrid />} title={`No ${activeTab} pins yet`} description="Your visual library will appear here as you create and save ideas." action="Upload pin" onAction={() => (window.location.href = "/upload")} />
          )}
        </div>
      </section>

      <Modal open={editing} onClose={() => setEditing(false)} title="Edit profile">
        <form className="space-y-4" onSubmit={onUpdate}>
          <Input label="Username" name="username" defaultValue={user.username} required minLength={3} />
          <Input label="Avatar URL" name="avatar" defaultValue={user.avatar} placeholder="https://..." />
          <label className="block space-y-2">
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Bio</span>
            <textarea name="bio" defaultValue={user.bio} rows="4" className="w-full rounded-lg border border-zinc-200 bg-white p-3 text-sm outline-none focus:border-ink focus:ring-4 focus:ring-zinc-900/10 dark:border-white/10 dark:bg-white/5" />
          </label>
          <Button type="submit" className="w-full" disabled={updateMutation.isPending}>{updateMutation.isPending ? "Saving..." : "Save profile"}</Button>
        </form>
      </Modal>
    </PageTransition>
  );
}
