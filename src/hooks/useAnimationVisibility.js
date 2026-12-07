import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

export default function useAnimationVisibility() {
  const ref = useRef(null);

  const visible = useInView(ref);
  const reduced = useReducedMotion();

  const [pageVisible, setPageVisible] = useState(
    () => !document.hidden
  );

  useEffect(() => {
    function updateVisibility() {
      setPageVisible(!document.hidden);
    }

    document.addEventListener(
      "visibilitychange",
      updateVisibility
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        updateVisibility
      );
    };
  }, []);

  return {
    ref,
    visible,
    reduced,
    running: visible && pageVisible && !reduced,
  };
}
