"use client";

import { motion } from "framer-motion";
import { PROCESS_STAGES } from "@/data/portfolio";
import styles from "./Process.module.scss";

export function Process() {
  return (
    <section id="process" className={styles.process}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.eyebrow}>04 / THE PROCESS</span>
          <h2 className={styles.title}>
            Beyond the code. <em>How ideas ship.</em>
          </h2>
          <p className={styles.subtitle}>
            How every product exploration moves from an initial observation to
            usable software—combining problem clarity, UX craft, and engineering
            execution.
          </p>
        </motion.div>

        <ol className={styles.grid}>
          {PROCESS_STAGES.map((stage, idx) => (
            <motion.li
              key={stage.step}
              className={styles.stepCard}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
            >
              <div className={styles.stepTop}>
                <span className={styles.stepNum}>{stage.step}</span>
                <span className={styles.artifact}>{stage.artifact}</span>
              </div>
              <h3 className={styles.stepTitle}>{stage.title}</h3>
              <p className={styles.stepDesc}>{stage.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
