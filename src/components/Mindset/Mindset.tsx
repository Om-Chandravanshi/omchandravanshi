"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { MINDSET_PILLARS, SKILL_CATEGORIES } from "@/data/portfolio";
import styles from "./Mindset.module.scss";

export function Mindset() {
  const [openId, setOpenId] = useState<string>(MINDSET_PILLARS[0].id);
  const activePillar =
    MINDSET_PILLARS.find((p) => p.id === openId) ?? MINDSET_PILLARS[0];

  return (
    <section id="mindset" className={styles.mindset}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}>
          <span>03 / HOW I THINK &amp; WORK</span>
          <span>DEPTH MEETS PERSPECTIVE</span>
        </div>

        <div className={styles.expertiseGrid}>
          <div className={styles.introCol}>
            <h2 className={styles.title}>
              Think. Design.
              <br />
              <em>Build with intent.</em>
            </h2>
            <p className={styles.muted}>
              Choose a discipline. Follow the thinking.
            </p>

            <div className={styles.thinkingPath} aria-live="polite">
              <span className={styles.eyebrow}>
                {activePillar.index} · {activePillar.roleLabel.toUpperCase()}
              </span>
              <ol>
                {activePillar.highlights.map((item, idx) => (
                  <li key={item}>
                    <span>0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
              <div className={styles.focusTag}>{activePillar.focusArea}</div>
            </div>
          </div>

          <div className={styles.accordionList}>
            {MINDSET_PILLARS.map((pillar, idx) => {
              const isOpen = pillar.id === openId;
              return (
                <article
                  key={pillar.id}
                  className={`${styles.accordionItem} ${
                    isOpen ? styles.expanded : ""
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`pillar-panel-${pillar.id}`}
                      onClick={() => setOpenId(pillar.id)}
                    >
                      <span>
                        <small className={styles.itemEyebrow}>
                          0{idx + 1} / {pillar.title}
                        </small>
                        <span className={styles.itemHeadline}>
                          {pillar.headline}
                        </span>
                      </span>
                      {isOpen ? (
                        <Minus size={18} aria-hidden="true" />
                      ) : (
                        <Plus size={18} aria-hidden="true" />
                      )}
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={`pillar-panel-${pillar.id}`}
                      className={styles.itemBody}
                    >
                      <p>{pillar.description}</p>
                      <p className={styles.strengths}>{pillar.focusArea}</p>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <div className={styles.skillsBlock}>
          <div className={styles.skillsIntro}>
            <span className={styles.skillsEyebrow}>
              TECHNICAL STACK &amp; CAPABILITIES
            </span>
            <p className={styles.skillsNote}>
              Organized by domain—reflecting real tools and disciplines I build
              with, without arbitrary percentage meters.
            </p>
          </div>

          <div className={styles.skillsGrid}>
            {SKILL_CATEGORIES.map((category, idx) => (
              <motion.div
                key={category.id}
                className={styles.skillCard}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <span className={styles.skillCode}>{category.code}</span>
                <h3 className={styles.skillTitle}>{category.title}</h3>
                <ul className={styles.tagList}>
                  {category.items.map((skill) => (
                    <li key={skill} className={styles.skillTag}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
