const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "JavaScript / TypeScript", level: 95 },
      { name: "React / Next.js", level: 85 },
      { name: "HTML & CSS / Tailwind", level: 95 },
      { name: "jQuery", level: 90 },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "PHP / WordPress", level: 95 },
      { name: "Node.js / Express", level: 80 },
      { name: "MySQL / PostgreSQL", level: 85 },
      { name: "REST API Design", level: 90 },
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      { name: "Git / GitHub", level: 90 },
      { name: "Zapier / Automation", level: 85 },
      { name: "Figma / Adobe XD", level: 75 },
      { name: "AI-Assisted Dev", level: 80 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28">
      {/* Background glow */}
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[var(--color-accent)]/5 blur-[150px]" />

      <div className="relative mx-auto max-w-5xl">
        <h2 className="mb-2 text-center text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-accent)]">
          Skills
        </h2>
        <h3 className="mb-14 text-center text-3xl font-bold text-white sm:text-4xl">
          My technical toolkit.
        </h3>

        <div className="grid gap-10 md:grid-cols-3">
          {skillCategories.map((category) => (
            <div key={category.title}>
              <h4 className="mb-6 text-lg font-bold text-white">
                {category.title}
              </h4>
              <div className="space-y-5">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-[var(--color-accent)]">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent)] to-[var(--color-accent)]/60"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
