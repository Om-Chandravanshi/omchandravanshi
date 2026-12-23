"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useUniverseControls } from "@/components/MotionProvider/MotionProvider";
import styles from "./IntroCurtain.module.scss";

export function IntroCurtain() {
  const { motionEnabled } = useUniverseControls();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!motionEnabled) {
      setVisible(false);
      return;
    }

    const alreadySeen = sessionStorage.getItem("om_universe_intro_seen");
    if (alreadySeen) {
      return;
    }

    setVisible(true);
    const timer = window.setTimeout(() => {
      sessionStorage.setItem("om_universe_intro_seen", "1");
      setVisible(false);
    }, 1550);

    return () => window.clearTimeout(timer);
  }, [motionEnabled]);

  const handleDismiss = () => {
    sessionStorage.setItem("om_universe_intro_seen", "1");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.curtain}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-label="Portfolio introduction"
          role="dialog"
          aria-modal="true"
        >
          <div className={styles.reflectionSweep} aria-hidden="true" />
          <div className={styles.inner}>
            <motion.p
              className={styles.prompt}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
            >
              EVERY IDEA BEGINS WITH CURIOSITY.
            </motion.p>
            <motion.div
              className={styles.identity}
              initial={{ opacity: 0, letterSpacing: "0.32em" }}
              animate={{ opacity: 1, letterSpacing: "0.18em" }}
              transition={{ duration: 0.65, delay: 0.45 }}
            >
              OM CHANDRAVANSHI
            </motion.div>
            <div className={styles.progressTrack} aria-hidden="true">
              <motion.span
                className={styles.progressFill}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.25, ease: "easeInOut" }}
              />
            </div>
          </div>
          <button
            type="button"
            className={styles.skipButton}
            onClick={handleDismiss}
          >
            SKIP INTRO
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
