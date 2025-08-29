"use client"

export function NeonPanel() {
  return (
    <div className="relative w-full">
      {/* Ambient neon orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl animate-[float_10s_ease-in-out_infinite]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-10 -right-20 h-56 w-56 rounded-full bg-emerald-500/20 blur-3xl animate-[float_12s_ease-in-out_infinite_reverse]"
      />

      <div className="relative group max-w-lg mx-auto text-center">
        <p
          className={[
            "text-pretty text-lg leading-relaxed md:text-xl",
            // Neon glow on hover using drop-shadows to simulate text-glow
            "transition duration-300",
            "group-hover:text-cyan-400 group-hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.75)]",
          ].join(" ")}
        >
          {
            "this is a sample app made on React + Spring Boot just to explore websockets with minimalist implementations"
          }
        </p>

        {/* Neon underline that brightens and expands on hover */}
        <span
          aria-hidden
          className="mt-4 block h-px w-24 mx-auto bg-cyan-500/40 transition-all duration-300 group-hover:w-40 group-hover:bg-cyan-400/90"
        />

        {/* Subtle scanline sweep on hover */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 -inset-y-6 opacity-0 group-hover:opacity-100 transition duration-500"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.08),transparent_60%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(34,211,238,0.15),transparent)] animate-[sweep_2.2s_linear_infinite]" />
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) translateX(0px) }
          50% { transform: translateY(-12px) translateX(6px) }
        }
        @keyframes sweep {
          0% { transform: translateX(-120%) }
          100% { transform: translateX(120%) }
        }
      `}</style>
    </div>
  )
}
