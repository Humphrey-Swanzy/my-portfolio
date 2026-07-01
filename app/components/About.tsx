import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden px-6 py-28">
      {/* Subtle background accent */}
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[var(--color-accent)]/5 blur-[150px]" />

      <div className="relative mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-5">
        {/* Image column */}
        <div className="flex justify-center md:col-span-2">
          <div className="relative h-64 w-64 overflow-hidden rounded-2xl border-2 border-white/10 sm:h-72 sm:w-72">
            <Image
              src="/Sway.png"
              alt="Humphrey Swanzy Quaicoe"
              fill
              className="object-cover"
            />
            {/* Gold corner accent */}
            <div className="absolute -bottom-1 -right-1 h-16 w-16 rounded-tl-2xl bg-[var(--color-accent)]/20" />
          </div>
        </div>

        {/* Text column */}
        <div className="md:col-span-3">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-accent)]">
            About Me
          </h2>
          <h3 className="mb-8 text-3xl font-bold leading-snug text-white sm:text-4xl">
            Crafting digital experiences that matter.
          </h3>
          <div className="space-y-4 text-base leading-relaxed text-gray-400">
            <p>
              I&apos;m a web developer and designer with 7+ years of experience,
              based in South Africa. I cut my teeth deep in WordPress — building
              complex themes, plugins, and custom platforms — and I&apos;m now
              expanding into Next.js and AI-assisted workflows to push what I can
              deliver even further.
            </p>
            <p>
              Whether it&apos;s a searchable nonprofit directory, a financial
              data dashboard, or an end-to-end WhatsApp commerce platform,
              I focus on shipping work that&apos;s clean, performant, and built
              to last.
            </p>
          </div>

          {/* Quick stats */}
          <div className="mt-10 flex flex-wrap gap-8">
            {[
              { value: "7+", label: "Years Experience" },
              { value: "20+", label: "Projects Delivered" },
              { value: "100%", label: "Client Satisfaction" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-[var(--color-accent)]">
                  {stat.value}
                </p>
                <p className="text-xs uppercase tracking-wider text-gray-500">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
