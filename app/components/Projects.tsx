const projects = [
  {
    title: "Helpmore Trust Index",
    description:
      "A searchable directory of 1,000+ vetted non-profit organisations built into a live WordPress platform with custom post types and advanced filtering.",
    tags: ["PHP", "MySQL", "JavaScript", "Custom Post Types"],
    number: "01",
  },
  {
    title: "Ranmore Fund Management",
    description:
      "Performance charts, a secured pricing API, and workflow automation for a financial services site, delivering real-time fund data to clients.",
    tags: ["JavaScript", "Highcharts", "REST API", "Zapier"],
    number: "02",
  },
  {
    title: "WhatsApp Prepaid Electricity",
    description:
      "A from-scratch platform letting South Africans buy prepaid electricity via WhatsApp, handling payments, vending, and delivery end-to-end.",
    tags: ["Node.js", "Express", "WhatsApp Cloud API"],
    number: "03",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28">
      {/* Background glow */}
      <div className="absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-[var(--color-accent)]/5 blur-[150px]" />

      <div className="relative mx-auto max-w-6xl">
        <h2 className="mb-2 text-center text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-accent)]">
          Projects
        </h2>
        <h3 className="mb-14 text-center text-3xl font-bold text-white sm:text-4xl">
          Some things I&apos;ve built.
        </h3>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="card-glow group rounded-2xl border border-white/10 bg-white/[.03] p-7 transition-all duration-400 hover:-translate-y-1 hover:border-[var(--color-accent)]/30 hover:bg-white/[.06] hover:shadow-[0_8px_40px_rgba(236,198,0,0.06)]"
            >
              {/* Project number */}
              <span className="mb-4 inline-block font-mono text-xs font-bold text-[var(--color-accent)]/50 transition-colors duration-300 group-hover:text-[var(--color-accent)]">
                {project.number}
              </span>

              <h4 className="mb-3 text-xl font-bold text-white">
                {project.title}
              </h4>
              <p className="mb-6 text-sm leading-relaxed text-gray-400">
                {project.description}
              </p>

              {/* Divider */}
              <div className="mb-5 h-px w-full bg-gradient-to-r from-[var(--color-accent)]/20 via-transparent to-transparent" />

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[var(--color-accent)]/15 bg-[var(--color-accent)]/5 px-3 py-1 text-xs font-medium text-[var(--color-accent)]/80"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
