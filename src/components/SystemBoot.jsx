import { useEffect, useState } from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  Check,
  Cpu,
  ArrowRight,
} from "lucide-react";

const SESSION_KEY = "ameer-portfolio-boot-v1";

const bootSteps = [
  "Initializing portfolio interface",
  "Loading technical universe",
  "Connecting project archive",
  "Preparing career timeline",
  "Portfolio interface ready",
];

function shouldShowBoot() {
  try {
    return sessionStorage.getItem(SESSION_KEY) !== "complete";
  } catch {
    return true;
  }
}

export default function SystemBoot() {
  const reduced = useReducedMotion();

  const [visible, setVisible] = useState(shouldShowBoot);
  const [completed, setCompleted] = useState(0);

  const progress = Math.round(
    completed / bootSteps.length * 100
  );

  function finishBoot() {
    try {
      sessionStorage.setItem(SESSION_KEY, "complete");
    } catch {
      // Continue when browser storage is unavailable.
    }

    setVisible(false);
  }

  useEffect(() => {
    if (!visible) return;

    if (reduced) {
      finishBoot();
      return;
    }

    const timers = bootSteps.map((_, index) =>
      setTimeout(() => {
        setCompleted(index + 1);
      }, 300 + index * 380)
    );

    const finishTimer = setTimeout(finishBoot, 2400);

    function handleKey(event) {
      if (event.key === "Escape") {
        finishBoot();
      }
    }

    window.addEventListener("keydown", handleKey);

    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(finishTimer);
      window.removeEventListener("keydown", handleKey);
    };
  }, [visible, reduced]);

  return (
    <AnimatePresence>

      {visible && !reduced && (

        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.025,
            filter: "blur(8px)",
          }}
          transition={{
            duration: .45,
            ease: [.22, 1, .36, 1],
          }}
          className="system-boot-screen fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-ink p-5"
        >

          <div className="pointer-events-none absolute inset-0 grid-overlay opacity-50" />

          <div className="system-boot-scanline" />

          <div className="relative w-full max-w-lg py-6">

            <div className="mb-4 flex items-center justify-between gap-3 font-mono text-[10px] tracking-widest">

              <span className="flex items-center gap-2 text-acid">
                <Cpu size={16} />
                AMEER SYSTEMS / V1.0
              </span>

              <button
                type="button"
                onClick={finishBoot}
                className="flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-muted hover:border-acid hover:text-acid"
              >
                SKIP
                <ArrowRight size={13} />
              </button>

            </div>

            <div className="relative mx-auto flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48">

              {[0, 1, 2].map(index => (

                <motion.div
                  key={index}
                  className="absolute rounded-full border border-dashed"
                  style={{
                    inset: index * 15,
                    borderColor:
                      index === 1
                        ? "#38BDF855"
                        : "#45F5B655",
                  }}
                  animate={{
                    rotate: index % 2 ? -360 : 360,
                  }}
                  transition={{
                    duration: 7 + index * 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

              ))}

              <motion.div
                initial={{
                  opacity: 0,
                  scale: .6,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                transition={{
                  duration: .55,
                  ease: "easeOut",
                }}
                className="system-boot-logo flex h-20 w-20 items-center justify-center rounded-2xl border border-acid bg-panel text-4xl font-black text-acid sm:h-24 sm:w-24"
              >
                MA
              </motion.div>

            </div>

            <motion.div
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: .2,
                duration: .45,
              }}
              className="mb-7 text-center"
            >

              <h2 className="text-2xl font-black tracking-widest text-bone sm:text-3xl">
                MOHAMED AMEER
              </h2>

              <p className="mt-3 font-mono text-xs tracking-widest text-coral">
                LINUX / CLOUD / DEVOPS
              </p>

            </motion.div>

            <div className="rounded-2xl border border-line bg-panel/80 p-4 sm:p-5">

              <div className="space-y-3">

                {bootSteps.map((step, index) => (

                  <div
                    key={step}
                    className="flex items-center gap-3 font-mono text-[10px] sm:text-xs"
                  >

                    <div className="flex h-4 w-4 shrink-0 items-center justify-center">

                      {completed > index ? (

                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="text-acid"
                        >
                          <Check size={14} />
                        </motion.div>

                      ) : (

                        <span className="h-1.5 w-1.5 rounded-full bg-line" />

                      )}

                    </div>

                    <span className={
                      completed > index
                        ? "text-bone"
                        : "text-muted"
                    }>
                      {step}
                    </span>

                    <span className="ml-auto shrink-0 text-acid">
                      {completed > index ? "OK" : "--"}
                    </span>

                  </div>

                ))}

              </div>

              <div className="mt-6">

                <div className="mb-3 flex justify-between font-mono text-[10px] text-muted">

                  <span>
                    {progress === 100
                      ? "INTERFACE READY"
                      : "INITIALIZING"}
                  </span>

                  <span className="text-acid">
                    {progress}%
                  </span>

                </div>

                <div
                  role="progressbar"
                  aria-label="Portfolio introduction"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                  className="h-1.5 overflow-hidden rounded-full bg-line"
                >

                  <motion.div
                    animate={{
                      width: `${progress}%`,
                    }}
                    transition={{
                      duration: .3,
                    }}
                    className="h-full rounded-full bg-gradient-to-r from-acid to-coral"
                  />

                </div>

              </div>

            </div>

            <p className="mt-6 text-center font-mono text-[9px] tracking-widest text-muted">
              PORTFOLIO INTERFACE / PRESS ESC TO SKIP
            </p>

          </div>

        </motion.div>

      )}

    </AnimatePresence>
  );
}


