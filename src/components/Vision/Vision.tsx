"use client";

import { motion } from "framer-motion";
import { Compass, Cpu, Flame } from "lucide-react";
import { SITE_META, VISION_HORIZONS } from "@/data/portfolio";
import styles from "./Vision.module.scss";

export function Vision() {
  return (
    <section id="vision" className={styles.vision}>
      <div className={styles.atmosphere} aria-hidden="true" />
      <div className={styles.container}>
        <div className={styles.split}>
          <motion.div
            className={styles.humanCol}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className={styles.eyebrow}>
              06 / THE HUMAN &amp; NEXT CHAPTER
            </span>
            <h2 className={styles.title}>
              Still learning.
              <br />
              <em>Still becoming.</em>
            </h2>

            <p className={styles.lead}>
              Outside the code editor, I&apos;m driven by the same thing that
              pulled me into technology in the first place: wanting to see how
              systems work and how ideas turn into something useful.
            </p>

            <div className={styles.traits}>
              <div className={styles.traitCard}>
                <Cpu size={18} className={styles.traitIcon} aria-hidden="true" />
                <div>
                  <h3>Academic &amp; Engineering Depth</h3>
                  <p>
                    Pursuing science studies alongside independent software
                    building, with a long-term goal of studying at IIT Kanpur.
                  </p>
                </div>
              </div>

              <div className={styles.traitCard}>
                <Compass
                  size={18}
                  className={styles.traitIcon}
                  aria-hidden="true"
                />
                <div>
                  <h3>Broad Technical Curiosity</h3>
                  <p>
                    Exploring AI workflows, automation, Unity 3D environments,
                    video storytelling, and cybersecurity fundamentals.
                  </p>
                </div>
              </div>

              <div className={styles.traitCard}>
                <Flame
                  size={18}
                  className={styles.traitIcon}
                  aria-hidden="true"
                />
                <div>
                  <h3>Grounded Ambition</h3>
                  <p>{SITE_META.closingStatement}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className={styles.horizonCol}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <div className={styles.horizonCard}>
              <span className={styles.horizonEyebrow}>
                CHAPTER 08 // THE STORY ISN&apos;T FINISHED
              </span>
              <h3 className={styles.horizonTitle}>Where This Journey Is Heading</h3>

              <ul className={styles.horizonList}>
                {VISION_HORIZONS.map((goal, i) => (
                  <li key={goal} className={styles.horizonItem}>
                    <span className={styles.horizonNum}>0{i + 1}</span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
