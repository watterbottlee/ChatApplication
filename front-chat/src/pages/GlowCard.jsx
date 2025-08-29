import React from "react";

export const GlowCard = ({ children }) => {
  return (
    <>
      <style jsx>{`
        .glow-card {
          box-shadow: 0 0 0 1px rgba(34, 197, 94, 0.25), 0 15px 40px rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(4px);
        }
        .rotate-layer {
          background:
            conic-gradient(
              from var(--angle, 0deg),
              rgba(34, 197, 94, 0.0) 0deg,
              rgba(34, 197, 94, 0.45) 60deg,
              rgba(34, 197, 94, 0.0) 120deg,
              rgba(34, 197, 94, 0.4) 180deg,
              rgba(34, 197, 94, 0.0) 240deg,
              rgba(34, 197, 94, 0.35) 300deg,
              rgba(34, 197, 94, 0.0) 360deg
            );
          filter: blur(12px);
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
             
      <div className="relative rounded-2xl p-0.5 overflow-hidden glow-card h-full">
        {/* Rotating conic gradient behind creating a moving green light along the border */}
        <div className="absolute inset-0 -z-10 rotate-layer" aria-hidden="true" />
                
        {/* Inner panel - removed max-w-md constraint and added h-full */}
        <div className="relative rounded-[calc(1rem-2px)] bg-neutral-900/90 p-6 h-full flex flex-col">
          {children}
        </div>
      </div>
    </>
  );
};