import { motion } from "framer-motion";
import { cn } from "../../utils/cn";

const variants = {
  primary: "bg-ink text-white shadow-soft hover:bg-black dark:bg-white dark:text-ink",
  ghost: "bg-transparent hover:bg-black/5 dark:hover:bg-white/10",
  soft: "bg-white/80 text-ink shadow-soft hover:bg-white dark:bg-white/10 dark:text-white",
  danger: "bg-berry text-white shadow-glow",
};

export default function Button({ children, className, variant = "primary", type = "button", disabled, ...props }) {
  return (
    <motion.button
      whileHover={{ y: disabled ? 0 : -1 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type={type}
      disabled={disabled}
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
