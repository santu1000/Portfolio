import SectionWrapper from "./SectionWrapper.jsx";

const skillGroups = [
  { title: "Core", items: ["Python", "Java", "C", "OOP"] },
  { title: "Machine Learning", items: ["Pandas", "NumPy", "Scikit-learn", "Matplotlib"] },
  { title: "Web & DB", items: ["HTML", "CSS", "JavaScript (Basics)", "SQL (Basics)"] },
  { title: "Tools", items: ["VS Code", "Git & GitHub", "Power BI", "Tableau", "MS Office"] }
];

export default function Skills() {
  return (
    <SectionWrapper id="skills" eyebrow="Skills" title="Technologies I work with">
      <div className="grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
              {group.title}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
