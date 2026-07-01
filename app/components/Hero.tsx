import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden">
      {/* Background image */}
      <Image
        src="/hero.jpeg"
        alt=""
        fill
        className="object-cover"
        priority
        quality={85}
      />

      {/* Dark overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-950/80 via-gray-950/70 to-gray-950" />

      {/* Accent glow */}
      <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-accent)]/10 blur-[140px]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
        <p className="animate-fade-in-up mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-[var(--color-accent)]">
          Hello there, I&apos;m
        </p>
        <h1 className="animate-fade-in-up animate-delay-100 mb-6 text-6xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-7xl md:text-9xl">
          Humphrey Swanzy
        </h1>
        <p className="animate-fade-in-up animate-delay-200 mb-12 text-lg font-medium text-gray-300 sm:text-xl">
          Web Developer &amp; Designer
        </p>
        <div className="animate-fade-in-up animate-delay-300 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#projects"
            className="inline-block rounded-full bg-[var(--color-accent)] px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-gray-950 transition-all duration-300 hover:bg-white hover:shadow-[0_0_30px_rgba(236,198,0,0.3)]"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="inline-block rounded-full border-2 border-white/20 px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg
          className="h-6 w-6 text-gray-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
