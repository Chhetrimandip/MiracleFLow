"use client";

import { useEffect, useRef } from "react";

function FlowAnimation() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const streamPaths = svg.querySelectorAll<SVGPathElement>("[data-stream]");
    const outputPath = svg.querySelector<SVGPathElement>("[data-output]");
    const node = svg.querySelector<SVGCircleElement>("[data-node]");

    streamPaths.forEach((path) => {
      const len = path.getTotalLength();
      path.style.strokeDasharray = `${len}`;
      path.style.strokeDashoffset = `${len}`;
    });

    if (outputPath) {
      const len = outputPath.getTotalLength();
      outputPath.style.strokeDasharray = `${len}`;
      outputPath.style.strokeDashoffset = `${len}`;
    }

    if (node) {
      node.style.opacity = "0";
      node.style.transform = "scale(0)";
      node.style.transformOrigin = "540px 180px";
    }

    requestAnimationFrame(() => {
      streamPaths.forEach((path) => {
        path.style.transition =
          "stroke-dashoffset 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.3s";
        path.style.strokeDashoffset = "0";
      });

      if (node) {
        node.style.transition =
          "opacity 0.3s ease 1.2s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) 1.2s";
        node.style.opacity = "1";
        node.style.transform = "scale(1)";
      }

      if (outputPath) {
        outputPath.style.transition =
          "stroke-dashoffset 1s cubic-bezier(0.25, 0.46, 0.45, 0.94) 1.45s";
        outputPath.style.strokeDashoffset = "0";
      }
    });
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 960 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full"
      aria-hidden="true"
    >
      <path
        data-stream
        d="M0,80 C240,80 380,180 540,180"
        stroke="var(--color-teal)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        data-stream
        d="M0,180 C240,180 380,180 540,180"
        stroke="var(--color-teal)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />
      <path
        data-stream
        d="M0,280 C240,280 380,180 540,180"
        stroke="var(--color-teal)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />

      <circle data-node cx="540" cy="180" r="44" fill="var(--color-teal)" />

      <path
        data-output
        d="M584,180 H960"
        stroke="var(--color-teal)"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.35"
      />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="bg-bone">
      <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center text-center px-6 pt-16 pb-4">
        <p className="font-sans text-xs text-teal tracking-[0.25em] uppercase mb-8">
          A new kind of local agency
        </p>
        <h1
          className="font-display font-bold text-ink tracking-tight mb-8 text-balance leading-[0.92]"
          style={{ fontSize: "clamp(3.25rem, 10vw, 7.5rem)" }}
        >
          Stop leaking leads.
        </h1>
        <p className="font-sans text-lg text-ink/55 max-w-md mx-auto leading-relaxed mb-12">
          Your website, Google listing and messaging — automated to capture every customer, every time.
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 px-8 py-4 bg-teal text-ink font-sans font-semibold text-base rounded-full hover:opacity-90 active:scale-[0.98] transition-all"
        >
          Book a free call →
        </a>
      </div>

      <div className="w-full overflow-hidden -mt-10">
        <FlowAnimation />
      </div>
    </section>
  );
}
