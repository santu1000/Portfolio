import SectionWrapper from "./SectionWrapper.jsx";

const items = [
  {
    title: "B.Tech — Computer Science & Engineering",
    org: "HKBK College of Engineering",
    time: "2022 – 2026",
    detail: "Current CGPA: 7.5"
  },
  {
    title: "Web Development (Corizo)",
    org: "Web Development Certification",
    time: "2025",
    detail: "Built functional e-commerce workflows and UI as part of training."
  },
  {
    title: "Python Programming & Java (NPTEL)",
    org: "Karunadu Technologies • NPTEL",
    time: "2023 – 2024",
    detail: "Strengthened core programming, problem-solving and OOP concepts."
  }
];

export default function Timeline() {
  return (
    <SectionWrapper id="timeline" eyebrow="Path" title="Education & training">
      <div className="space-y-5 border-l border-slate-200 pl-4 dark:border-slate-700">
        {items.map((item) => (
          <div key={item.title} className="relative pl-4">
            <span className="absolute -left-[9px] mt-1 h-3 w-3 rounded-full bg-primary-500 ring-4 ring-primary-soft dark:ring-slate-900" />
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              {item.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {item.org} • {item.time}
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
