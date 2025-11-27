import { useState } from "react";
import SectionWrapper from "./SectionWrapper.jsx";

const projects = [
  {
    title: "Fake Aadhaar Detection (FADe)",
    badge: "Web • ML Logic",
    category: "ML / AI",
    period: "2025",
    description:
      "Web-based platform to detect fake or tampered Aadhaar cards using structured validation rules and automated checks.",
    points: [
      "Implemented front-end and back-end flow for document upload and validation.",
      "Designed rule-based verification pipeline to identify inconsistencies.",
      "Improved document analysis accuracy through optimized validation logic."
    ],
    tech: ["HTML", "CSS", "JavaScript", "Python (logic)", "Validation Rules"]
  },
  {
    title: "Morse Code via Eye Blink & Sound",
    badge: "Assistive ML",
    category: "ML / AI",
    period: "2025",
    description:
      "Assistive communication system that converts eye blinks and sound patterns into Morse code for users with limited mobility.",
    points: [
      "Built real-time eye detection using computer vision techniques.",
      "Combined blink and sound pattern recognition to generate Morse output.",
      "Optimized responsiveness for smooth and accessible user experience."
    ],
    tech: ["Python", "OpenCV", "Signal Processing", "Machine Learning"]
  },
  {
    title: "Cricket Match Analytics",
    badge: "Data & Analytics",
    category: "Data / Analytics",
    period: "2024",
    description:
      "Analytics workflows for player performance and match prediction using statistical features.",
    points: [
      "Performed data preprocessing, feature engineering, and model evaluation.",
      "Visualized performance metrics and results for better insights."
    ],
    tech: ["Python", "Pandas", "NumPy", "ML Models"]
  },
  {
    title: "E-commerce Web Flows",
    badge: "Web Dev",
    category: "Web",
    period: "2025",
    description:
      "Built functional e-commerce workflows as part of web development training.",
    points: [
      "Implemented user login, product browsing, and cart logic.",
      "Designed simple UI for product listing and checkout experience."
    ],
    tech: ["HTML", "CSS", "JavaScript"]
  }
];

const filters = ["All", "ML / AI", "Data / Analytics", "Web"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <SectionWrapper id="projects" eyebrow="Projects" title="Selected work">
      <div className="mb-5 flex flex-wrap gap-2 text-xs">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`rounded-full border px-3 py-1 font-medium transition ${
              activeFilter === f
                ? "border-primary-500 bg-primary-600 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.title}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-soft dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                {project.title}
              </h3>
              <span className="rounded-full bg-primary-soft px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary-700 dark:bg-slate-800 dark:text-primary-300">
                {project.badge}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              {project.period} • {project.category}
            </p>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">
              {project.description}
            </p>
            <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              {project.points.map((p, idx) => (
                <li key={idx} className="flex gap-2">
                  <span className="mt-[6px] h-[3px] w-[3px] rounded-full bg-slate-400" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionWrapper>
  );
}
