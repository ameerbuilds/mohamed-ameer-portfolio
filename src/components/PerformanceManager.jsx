import { useEffect } from "react";

export default function PerformanceManager() {
  useEffect(() => {
    const root = document.documentElement;

    function update() {
      root.classList.toggle(
        "page-inactive",
        document.hidden
      );
    }

    update();

    document.addEventListener(
      "visibilitychange",
      update
    );

    return () => {
      document.removeEventListener(
        "visibilitychange",
        update
      );

      root.classList.remove("page-inactive");
    };
  }, []);

  return null;
}
