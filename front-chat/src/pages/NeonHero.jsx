import React from "react";

export const NeonHero = () => {
  return (
    <>
      <style jsx>{`
        .neon-text {
          color: #22c55e; /* green-500 base color */
          text-shadow:
            0 0 8px rgba(34, 197, 94, 0.6),
            0 0 16px rgba(34, 197, 94, 0.4),
            0 0 24px rgba(34, 197, 94, 0.2);
          transition: all 0.4s ease;
          position: relative;
          display: inline-block;
        }
        
        .neon-text:hover {
          color: #10b981; /* green-600 on hover */
          text-shadow:
            0 0 12px rgba(34, 197, 94, 0.9),
            0 0 24px rgba(34, 197, 94, 0.7),
            0 0 36px rgba(34, 197, 94, 0.5),
            0 0 48px rgba(16, 185, 129, 0.4),
            0 0 60px rgba(16, 185, 129, 0.3);
          transform: scale(1.05);
          filter: brightness(1.2) drop-shadow(0 0 15px rgba(34, 197, 94, 0.4));
        }
        


      `}</style>
      
      <div className="relative text-center">
        <h2
          className="text-pretty text-4xl md:text-5xl lg:text-6xl font-bold leading-tight neon-text cursor-pointer select-none"
          aria-label="Sample app description with simple hover effect"
        >
          this is a sample app made on React + Spring Boot just to explore websockets with minimalist implementations
        </h2>
        
        <p className="mt-8 text-lg text-neutral-400 max-w-prose mx-auto">
          Real-time chat with WebSocket magic ✨
        </p>
      </div>
    </>
  );
};