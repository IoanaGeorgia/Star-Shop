import React from "react";

const DATA_PATHS = [
  { top: "8%", left: "6%", length: 160, angle: 0, duration: "3.2s", delay: "0s" },
  { top: "14%", left: "34%", length: 140, angle: 90, duration: "2.8s", delay: "-1.1s" },
  { top: "10%", left: "72%", length: 190, angle: 180, duration: "3.6s", delay: "-0.5s" },
  { top: "22%", left: "88%", length: 150, angle: 90, duration: "3.1s", delay: "-2.0s" },
  { top: "28%", left: "18%", length: 175, angle: 0, duration: "3.9s", delay: "-1.4s" },
  { top: "34%", left: "54%", length: 130, angle: 270, duration: "2.7s", delay: "-0.8s" },
  { top: "42%", left: "8%", length: 150, angle: 90, duration: "3.4s", delay: "-2.3s" },
  { top: "46%", left: "78%", length: 185, angle: 180, duration: "3.7s", delay: "-1.2s" },
  { top: "54%", left: "40%", length: 165, angle: 0, duration: "3.0s", delay: "-0.4s" },
  { top: "62%", left: "22%", length: 145, angle: 180, duration: "3.5s", delay: "-1.9s" },
  { top: "66%", left: "92%", length: 160, angle: 270, duration: "2.9s", delay: "-0.7s" },
  { top: "74%", left: "62%", length: 180, angle: 0, duration: "3.8s", delay: "-2.5s" },
  { top: "80%", left: "12%", length: 170, angle: 0, duration: "3.3s", delay: "-1.0s" },
  { top: "88%", left: "46%", length: 150, angle: 90, duration: "2.6s", delay: "-1.6s" },
  { top: "92%", left: "82%", length: 165, angle: 180, duration: "3.4s", delay: "-0.3s" },
];

export default function ParralaxCover() {
  return (
    <div className="decoration-par" aria-hidden="true">
      <div className="starfield-layer">
        {DATA_PATHS.map((path, index) => (
          <div
            key={index}
            className="data-trace"
            style={{
              top: path.top,
              left: path.left,
              width: `${path.length}px`,
              "--trace-length": `${path.length}px`,
              "--duration": path.duration,
              "--delay": path.delay,
              transform: `rotate(${path.angle}deg)`,
            }}
          >
            <span className="data-pulse" />
            <span className="data-pulse secondary" />
          </div>
        ))}
      </div>
    </div>
  );
}