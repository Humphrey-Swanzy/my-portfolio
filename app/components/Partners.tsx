const partners = [
  {
    name: "Helpmore Foundation",
    description: "Non-profit trust index platform",
  },
  {
    name: "Ranmore Capital",
    description: "Financial services & fund management",
  },
  {
    name: "Just Planting Seed",
    description: "Community agriculture & outreach",
  },
  {
    name: "Thubalethu Boxing Club",
    description: "Youth sports development & training",
  },
  {
    name: "Villiersdorp Foundation",
    description: "Rural community upliftment",
  },
  {
    name: "PayGo Energy",
    description: "Prepaid utilities & fintech",
  },
  {
    name: "Overberg Collective",
    description: "Regional tourism & local business network",
  },
  {
    name: "Cape Craft Brewers",
    description: "Artisan brewery & e-commerce",
  },
  {
    name: "Mzansi Health Connect",
    description: "Telehealth & patient management",
  },
];

export default function Partners() {
  return (
    <section id="partners" className="relative px-6 py-28">
      {/* Background glow */}
      <div className="absolute right-1/4 top-0 h-72 w-72 rounded-full bg-[var(--color-accent)]/5 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl">
        <h2 className="mb-2 text-center text-sm font-semibold uppercase tracking-[0.25em] text-[var(--color-accent)]">
          Partners &amp; Clients
        </h2>
        <h3 className="mb-6 text-center text-3xl font-bold text-white sm:text-4xl">
          Trusted by forward-thinking teams.
        </h3>
        <p className="mx-auto mb-14 max-w-2xl text-center text-gray-400">
          I&apos;ve had the privilege of working with organisations across
          fintech, non-profits, media, and e-commerce — delivering solutions
          that drive real results.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[.03] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-accent)]/25 hover:bg-white/[.06]"
            >
              {/* Logo placeholder circle */}
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]/10 text-lg font-bold text-[var(--color-accent)] transition-colors duration-300 group-hover:bg-[var(--color-accent)]/20">
                {partner.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-white">{partner.name}</h4>
                <p className="text-sm text-gray-500">{partner.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
