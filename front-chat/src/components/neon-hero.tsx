"use client"

export function NeonHero() {
  return (
    <div className="group relative">
      <h2
        className="text-pretty text-2xl md:text-3xl font-semibold leading-relaxed neon-text cursor-pointer"
        aria-label="Sample app description with neon hover effect"
      >
        this is a sample app made on React + Spring Boot just to explore websockets with minimalist implementations
      </h2>

      {/* subtle underline that brightens on hover */}
      <div className="mt-4 h-px w-24 bg-cyan-500/30 transition-all duration-500 group-hover:w-40 group-hover:bg-cyan-400/70" />

      <p className="mt-6 text-sm text-neutral-400 max-w-prose">
        Hover the sentence above to see the neon glow effect. Built to be minimal, fast, and easy to extend.
      </p>

      <style >{`
        .neon-text {
          color: #06b6d4; /* cyan-500 */
          text-shadow:
            0 0 6px rgba(6, 182, 212, 0.55),
            0 0 14px rgba(6, 182, 212, 0.35);
          transition: transform 250ms ease, text-shadow 250ms ease, filter 250ms ease;
        }
        .neon-text:hover {
          transform: translateY(-1px);
          text-shadow:
            0 0 10px rgba(6, 182, 212, 0.75),
            0 0 22px rgba(34, 197, 94, 0.6),
            0 0 36px rgba(6, 182, 212, 0.45);
          filter: drop-shadow(0 0 10px rgba(6, 182, 212, 0.25));
        }
      `}</style>
    </div>
  )
}
