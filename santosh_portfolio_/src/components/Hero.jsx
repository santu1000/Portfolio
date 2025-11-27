import { motion } from "framer-motion";
import profile from "../assets/profile.jpg";

const roles = [
  "Aspiring Data Scientist & Machine Learning Engineer",
  "AI & Web Developer",
  "Full-Stack Developer"
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="border-b border-slate-200/70 dark:border-slate-800/70
      bg-gradient-to-b from-slate-50 via-blue-50/40 to-white
      dark:from-slate-950 dark:via-slate-900 dark:to-slate-950"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 pb-16 pt-16 
      sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pt-20">
        {/* Left text content */}
        <div className="max-w-xl">
          <motion.p
            className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-600 dark:text-primary-400"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Data Science • Machine Learning • Web
          </motion.p>

          <motion.h1
            className="mt-4 text-3xl font-semibold tracking-tight text-slate-900
            dark:text-slate-50 sm:text-4xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Hi, I&apos;m{" "}
            <span className="text-primary-600 dark:text-primary-400">
              Santosh S Badiger.
            </span>
          </motion.h1>

          <motion.p
            className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Aspiring Data Scientist &amp; Machine Learning Engineer
          </motion.p>

          <motion.p
            className="mt-4 text-sm text-slate-600 dark:text-slate-300"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            I&apos;m a Computer Science undergraduate focused on AI, machine
            learning, and full‑stack development — building practical,
            scalable, and user‑centric solutions using data-driven approaches.
          </motion.p>

          <motion.div
            className="mt-6 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <a
              href="#projects"
              className="inline-flex items-center rounded-full bg-primary-600 px-4 py-2 
              text-xs font-medium text-white shadow-soft hover:bg-primary-700 transition"
            >
              🚀 View Projects
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-slate-300 
              dark:border-slate-600 px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 
              hover:bg-slate-200 dark:hover:bg-slate-800 transition"
            >
              ✉ Contact Me
            </a>
          </motion.div>

          <motion.div
            className="mt-6 flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {roles.map((role) => (
              <span
                key={role}
                className="rounded-full bg-white px-3 py-1 shadow border border-slate-200
                dark:bg-slate-900 dark:border-slate-700"
              >
                {role}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Profile image card */}
        <motion.div
          whileHover={{ scale: 1.05, rotate: 1 }}
          transition={{ type: "spring", stiffness: 220, damping: 15 }}
          className="flex justify-center sm:justify-end"
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-[28px] bg-gradient-to-tr from-blue-400/50 via-sky-400/40 to-indigo-500/40 blur-2xl opacity-70" />
            <div className="relative rounded-[24px] bg-white/70 dark:bg-slate-900/80 p-1 shadow-soft">
              <img
                src={profile}
                alt="Santosh S Badiger"
                className="h-44 w-44 sm:h-56 sm:w-56 rounded-[20px] object-cover
                border border-slate-200 dark:border-slate-700"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
