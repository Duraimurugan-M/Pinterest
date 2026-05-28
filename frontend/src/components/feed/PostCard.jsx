import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiHeart } from "../../utils/icons";
import { getImageUrl } from "../../utils/images";

export default function PostCard({ post }) {
  return (
    <motion.article whileHover={{ y: -4 }} className="group overflow-hidden rounded-lg bg-white shadow-soft ring-1 ring-zinc-200/70 dark:bg-white/5 dark:ring-white/10">
      <Link to={`/posts/${post._id}`} className="block">
        <div className="relative overflow-hidden bg-zinc-100 dark:bg-white/10">
          <img src={getImageUrl(post.image?.url)} alt={post.title} loading="lazy" className="w-full object-cover transition duration-500 group-hover:scale-105" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent p-3 opacity-0 transition group-hover:opacity-100">
            <div className="flex items-center gap-2 text-sm font-medium text-white">
              <FiHeart /> {post.likes?.length || 0}
            </div>
          </div>
        </div>
        <div className="space-y-2 p-3">
          <h3 className="line-clamp-2 text-sm font-semibold">{post.title}</h3>
          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span>{post.category}</span>
            <span>@{post.createdBy?.username || "creator"}</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
