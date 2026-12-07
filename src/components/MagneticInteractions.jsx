import { useEffect } from "react";
import { animate } from "framer-motion";

const selector = [
  ".btn-primary",
  ".btn-outline",
  "[data-magnetic]",
].join(",");

export default function MagneticInteractions() {
  useEffect(() => {
    const pointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let active = null;
    let animation = null;

    function reset() {
      if (!active) return;

      animation?.stop();

      active.style.setProperty("--magnetic-x", "0px");
      active.style.setProperty("--magnetic-y", "0px");
      active.removeAttribute("data-magnetic-active");

      active = null;
    }

    function handleMove(event) {
      if (
        reduced.matches ||
        !pointer.matches ||
        event.pointerType !== "mouse"
      ) {
        reset();
        return;
      }

      if (!(event.target instanceof Element)) return;

      const target = event.target.closest(selector);

      if (
        !target ||
        target.matches(":disabled, [aria-disabled='true']")
      ) {
        reset();
        return;
      }

      if (active !== target) {
        reset();
        active = target;
      }

      const rect = target.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const moveX = Math.max(
        -9,
        Math.min(9, (x - rect.width / 2) * .12)
      );

      const moveY = Math.max(
        -7,
        Math.min(7, (y - rect.height / 2) * .16)
      );

      target.setAttribute("data-magnetic-active", "true");

      target.style.setProperty("--magnetic-x", `${moveX}px`);
      target.style.setProperty("--magnetic-y", `${moveY}px`);

      target.style.setProperty("--glow-x", `${x}px`);
      target.style.setProperty("--glow-y", `${y}px`);
    }

    function handleClick(event) {
      if (
        reduced.matches ||
        !(event.target instanceof Element)
      ) return;

      const target = event.target.closest(selector);

      if (!target || target.matches(":disabled")) return;

      animation?.stop();

      animation = animate(
        target,
        { scale: [1, .96, 1] },
        { duration: .25 }
      );
    }

    document.addEventListener("pointermove", handleMove, {
      passive: true,
    });

    document.addEventListener("click", handleClick);
    document.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    window.addEventListener("scroll", reset, {
      passive: true,
    });

    reduced.addEventListener("change", reset);
    pointer.addEventListener("change", reset);

    return () => {
      reset();
      animation?.stop();

      document.removeEventListener("pointermove", handleMove);
      document.removeEventListener("click", handleClick);
      document.removeEventListener("pointerleave", reset);

      window.removeEventListener("blur", reset);
      window.removeEventListener("scroll", reset);

      reduced.removeEventListener("change", reset);
      pointer.removeEventListener("change", reset);
    };
  }, []);

  return null;
}
