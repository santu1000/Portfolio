import { motion } from "framer-motion";

export default function Loader() {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-50 dark:bg-slate-950">
      <motion.div
        className="h-12 w-12 rounded-3xl border-[3px] border-primary-500 border-t-transparent"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
      />
    </div>
  );
}
