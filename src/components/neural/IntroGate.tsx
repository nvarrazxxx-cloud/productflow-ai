"use client";

import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { NeuralNetworkCanvas } from "./NeuralNetworkCanvas";

const STORAGE_KEY = "productflow_intro_entered";

export function IntroGate() {
  const [visible, setVisible] = useState(true);
  const [expanding, setExpanding] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") {
        setVisible(false);
      }
    } catch {
      // ignore storage access issues
    }

    const handleReplay = () => {
      try {
        window.sessionStorage.removeItem(STORAGE_KEY);
      } catch {
        // ignore
      }
      setExpanding(false);
      setVisible(true);
    };

    window.addEventListener("productflow:replay-intro", handleReplay);
    return () => {
      window.removeEventListener("productflow:replay-intro", handleReplay);
    };
  }, []);

  const handleEnter = useCallback(() => {
    if (expanding) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setExpanding(true);

    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // ignore
    }

    const delay = reducedMotion ? 120 : 1050;
    window.setTimeout(() => {
      setVisible(false);
      setExpanding(false);
    }, delay);
  }, [expanding]);

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleEnter();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [visible, handleEnter]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="intro-gate"
          role="dialog"
          aria-modal="true"
          aria-label="ProductFlow.ai interactive entrance"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black text-white"
        >
          <NeuralNetworkCanvas mode="intro" expanding={expanding} />

          {/* Subtle radial vignette to preserve typographic contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.18)_0%,rgba(0,0,0,0.68)_78%,rgba(0,0,0,0.92)_100%)]"
          />

          <motion.div
            animate={
              expanding
                ? { opacity: 0, scale: 1.08, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }
                : { opacity: 1, scale: 1 }
            }
            className="relative z-10 flex flex-col items-center px-6 text-center"
          >
            <p className="mb-8 text-xs tracking-[0.28em] text-white/55">
              PRODUCTFLOW.AI
            </p>

            <button
              type="button"
              onClick={handleEnter}
              className="group relative inline-flex items-center gap-4 border border-white/25 bg-black/55 px-9 py-4 text-xs font-medium tracking-[0.26em] text-white backdrop-blur-md transition-all duration-500 hover:border-white hover:bg-white hover:text-black focus-visible:border-white"
            >
              <span>ENTER PRODUCTFLOW</span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-white transition-colors duration-300 group-hover:bg-black"
              />
            </button>

            <p className="mt-8 text-xs text-white/40">
              Move cursor to interact with the neural field
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
