"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
import { MINDSET_PILLARS, ORIGIN_STORY, SITE_META } from "@/data/portfolio";
import styles from "./Origin.module.scss";

const DISCIPLINE_OPTIONS = [
  { id: "builder", label: "Build", centerWord: "STRUCTURE" },
  { id: "thinker", label: "Design & Think", centerWord: "PERSPECTIVE" },
  { id: "educator", label: "Educate", centerWord: "CLARITY" },
] as const;

export function Origin() {
  const [monochrome, setMonochrome] = useState(true);
  const [activeDiscipline, setActiveDiscipline] = useState<string>("builder");

  const activeIndex = MINDSET_PILLARS.findIndex(
    (p) => p.id === activeDiscipline
  );
  const currentPillar = MINDSET_PILLARS[activeIndex] ?? MINDSET_PILLARS[0];
  const currentMeta =
    DISCIPLINE_OPTIONS.find((d) => d.id === activeDiscipline) ??
    DISCIPLINE_OPTIONS[0];

  return (
    <section id="origin" className={styles.origin}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}>
          <span>{ORIGIN_STORY.chapter}</span>
          <span>A CONNECTED PERSPECTIVE</span>
        </div>

        <div className={styles.aboutGrid}>
          <motion.div
            className={styles.aboutCopy}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className={styles.editorialTitle}>
              Curiosity is
              <br />
              the starting point.
              <br />
              <em>Building is the proof.</em>
            </h2>

            <p className={styles.lead}>{SITE_META.philosophy}</p>

            <div className={styles.paragraphs}>
              {ORIGIN_STORY.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className={styles.portraitInline}>
              <div className={styles.portraitThumb}>
                <Image
                  src="/images/om-portrait.jpg"
                  alt="Studio portrait of Om Chandravanshi"
                  fill
                  sizes="120px"
                  className={`${styles.portraitImg} ${
                    monochrome ? styles.silverGrade : ""
                  }`}
                />
              </div>
              <div className={styles.portraitCaptionCol}>
                <span className={styles.portraitCaption}>
                  ARCHIVE // OM CHANDRAVANSHI — SCIENCE &amp; SOFTWARE JOURNEY
                </span>
                <button
                  type="button"
                  className={styles.toneBtn}
                  onClick={() => setMonochrome((prev) => !prev)}
                >
                  {monochrome ? "Switch to Natural Color" : "Switch to Monochrome"}
                </button>
              </div>
            </div>

            <div className={styles.identityNotes}>
              <span>BUILDER&apos;S DRIVE.</span>
              <span>DESIGNER&apos;S EYE.</span>
              <span>EDUCATOR&apos;S VOICE.</span>
            </div>
          </motion.div>

          {/* Interactive Discipline Explorer matching architectural editorial visual */}
          <motion.div
            className={styles.signalExplorer}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.08 }}
          >
            <div className={styles.signalTopline}>
              <span className={styles.eyebrow}>
                THREE DISCIPLINES. ONE PERSPECTIVE.
              </span>
              <span className={styles.counter} aria-hidden="true">
                0{activeIndex + 1} / 03
              </span>
            </div>

            <div className={styles.signalVisual} aria-hidden="true">
              <div
                className={`${styles.orbitalShape} ${
                  styles[`shape_${activeDiscipline}`]
                }`}
              >
                <i />
                <i />
                <i />
                <i />
              </div>
              <span className={styles.centerLabel}>
                {currentMeta.centerWord}
              </span>
            </div>

            <div
              className={styles.signalOptions}
              role="group"
              aria-label="Explore Om's three disciplines"
            >
              {DISCIPLINE_OPTIONS.map((opt) => {
                const selected = opt.id === activeDiscipline;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={selected}
                    className={`${styles.optionBtn} ${
                      selected ? styles.optionActive : ""
                    }`}
                    onClick={() => setActiveDiscipline(opt.id)}
                  >
                    <span>{opt.label}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div className={styles.signalStory} aria-live="polite">
              <h3>{currentPillar.headline}</h3>
              <p>{currentPillar.description}</p>
              <div className={styles.focusLine}>{currentPillar.focusArea}</div>
            </div>

            <p className={styles.signalHint}>Choose a perspective above.</p>
          </motion.div>
        </div>

        {/* Verified Academic & Learning Trajectory */}
        <div className={styles.timelineSection}>
          <div className={styles.timelineHeader}>
            <Compass size={15} aria-hidden="true" />
            <span>JOURNEY &amp; ACADEMIC TRAJECTORY</span>
          </div>

          <div className={styles.milestoneGrid}>
            {ORIGIN_STORY.milestones.map((item, idx) => (
              <motion.article
                key={item.phase}
                className={styles.milestoneCard}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <div className={styles.milestoneTop}>
                  <span className={styles.phase}>{item.phase}</span>
                  <span className={styles.tag}>{item.tag}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
