const words = [
  "WordPress",
  "Next.js",
  "React",
  "TypeScript",
  "PHP",
  "Node.js",
  "Tailwind CSS",
  "REST APIs",
  "JavaScript",
  "MySQL",
  "AI Workflows",
  "UI/UX Design",
];

// Repeat 4x so the strip is wide enough for a seamless infinite loop
const repeated = [...words, ...words, ...words, ...words];

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-white/5 bg-white/[.02] py-5">
      <div className="animate-marquee flex w-max">
        {repeated.map((word, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-6 px-4 whitespace-nowrap text-sm font-semibold uppercase tracking-widest text-gray-500"
          >
            {word}
            <span className="text-[var(--color-accent)]">&#x2022;</span>
          </span>
        ))}
      </div>
    </div>
  );
}
