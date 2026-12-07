import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export default function Background() {
  const backgroundRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;

    function handleMove(event) {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        backgroundRef.current?.style.setProperty("--pointer-x", `${event.clientX}px`);
        backgroundRef.current?.style.setProperty("--pointer-y", `${event.clientY}px`);
      });
    }

    window.addEventListener("pointermove", handleMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handleMove);
      cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return (
    <div
      ref={backgroundRef}
      aria-hidden="true"
      className="obsidian-background pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 grid-overlay opacity-60" />
      <div className="obsidian-ambient obsidian-ambient-one" />
      <div className="obsidian-ambient obsidian-ambient-two" />
      <div className="obsidian-pointer-glow absolute inset-0" />
    </div>
  );
}
