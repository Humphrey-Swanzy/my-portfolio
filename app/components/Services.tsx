const services = [
  {
    title: "Web Development",
    description:
      "Custom websites and web applications built from the ground up, from WordPress to full-stack Next.js — fast, responsive, and production-ready.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
      </svg>
    ),
  },
  {
    title: "UI/UX Design",
    description:
      "Clean, intuitive interfaces designed mobile-first. I turn wireframes and ideas into polished layouts that look great and convert.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    ),
  },
  {
    title: "API Integration",
    description:
      "Connecting systems with secured REST APIs, third-party services, payment gateways, and workflow automation tools like Zapier.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.63a4.5 4.5 0 00-1.242-7.244l4.5-4.5a4.5 4.5 0 016.364 6.364l-1.757 1.757" />
      </svg>
    ),
  },
  {
    title: "WordPress Solutions",
    description:
      "Custom themes, plugins, CPTs, and WooCommerce setups. 7+ years of WordPress expertise from simple blogs to enterprise platforms.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="relative px-6 py-28">
      {/* Background glow */}
      <div className="absolute left-1/3 top-0 h-80 w-80 rounded-full bg-[var(--color-accent)]/5 blur-[150px]" />

      <div className="relative mx-auto max-w-6xl">
        <h2 className="mb-2 text-center text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-accent)]">
          Services
        </h2>
        <h3 className="mb-6 text-center text-3xl font-bold text-white sm:text-4xl">
          What I can do for you.
        </h3>
        <p className="mx-auto mb-14 max-w-2xl text-center text-gray-400">
          From concept to deployment, I handle the full lifecycle of web
          projects — whether you need a standalone site, a complex integration,
          or a fresh design system.
        </p>

        <div className="grid gap-8 sm:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-2xl border border-white/10 bg-white/[.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]/25 hover:bg-white/[.06]"
            >
              <div className="mb-5 inline-flex rounded-xl bg-[var(--color-accent)]/10 p-3 text-[var(--color-accent)] transition-colors duration-300 group-hover:bg-[var(--color-accent)]/20">
                {service.icon}
              </div>
              <h4 className="mb-3 text-xl font-bold text-white">
                {service.title}
              </h4>
              <p className="text-sm leading-relaxed text-gray-400">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
