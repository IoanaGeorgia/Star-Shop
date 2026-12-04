import React, { useEffect, useRef } from "react";


const STARFIELD_DOTS = [
  { top: "12%", left: "18%", size: 20, speed: 0.03, opacity: 0.55 },
  { top: "24%", left: "78%", size: 15, speed: 0.06, opacity: 0.75 },
  { top: "38%", left: "42%", size: 10, speed: 0.04, opacity: 0.45 },
  { top: "55%", left: "86%", size: 20, speed: 0.07, opacity: 0.65 },
  { top: "68%", left: "14%", size: 15, speed: 0.05, opacity: 0.7 },
  { top: "82%", left: "64%", size: 10, speed: 0.08, opacity: 0.5 },
];

export default function ParralaxCover() {
  const containerRef = useRef(null);

  useEffect(() => {
    let frameId = null;

    const updateScrollVar = () => {
      if (containerRef.current) {
        containerRef.current.style.setProperty("--scroll-y", `${window.scrollY}px`);
      }
      frameId = null;
    };

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(updateScrollVar);
      }
    };

    updateScrollVar();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="decoration-par" aria-hidden="true">
      <div className="starfield-layer">
        {STARFIELD_DOTS.map((star, index) => (
          <span
            key={index}
            className="star-dot"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
              transform: `translate3d(0, calc(var(--scroll-y, 0px) * ${star.speed}), 0)`,
            }}
          />
        ))}
      </div>

     
    </div>
  );
}