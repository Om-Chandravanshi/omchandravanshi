"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github, Instagram, Linkedin, Youtube } from "lucide-react";
import { CONTENT_PILLARS, SITE_META, SOCIAL_PLATFORMS } from "@/data/portfolio";
import styles from "./Voice.module.scss";

const PLATFORM_ICONS = {
  youtube: Youtube,
  instagram: Instagram,
  github: Github,
  linkedin: Linkedin,
};

export function Voice() {
  return (
    <section id="voice" className={styles.voice}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.eyebrow}>
            05 / THE VOICE · {SITE_META.brandName.toUpperCase()}
          </span>
          <h2 className={styles.title}>
            Knowledge should <em>travel.</em>
          </h2>
          <p className={styles.subtitle}>
            Sharing programming breakdowns, web development insights, and AI
            explorations openly across platforms—because teaching reinforces
            mastery.
          </p>
        </motion.div>

        <div className={styles.layout}>
          <div className={styles.editorialColumn}>
            <div className={styles.editorialCard}>
              <span className={styles.cardEyebrow}>
                EDUCATIONAL MEDIA FOCUS
              </span>
              <h3 className={styles.cardHeadline}>
                Making software engineering &amp; AI ideas clear without jargon.
              </h3>
              <div className={styles.pillarList}>
                {CONTENT_PILLARS.map((pillar) => (
                  <div key={pillar.index} className={styles.pillarItem}>
                    <span className={styles.pillarIndex}>{pillar.index}</span>
                    <div>
                      <h4 className={styles.pillarTitle}>{pillar.title}</h4>
                      <p className={styles.pillarDetail}>{pillar.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.platformsGrid}>
            {SOCIAL_PLATFORMS.map((platform, idx) => {
              const Icon = PLATFORM_ICONS[platform.id];
              return (
                <motion.a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.platformCard}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                >
                  <div className={styles.platformTop}>
                    <span className={styles.platformIcon}>
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      size={18}
                      className={styles.arrow}
                      aria-hidden="true"
                    />
                  </div>
                  <div className={styles.platformRole}>{platform.role}</div>
                  <h3 className={styles.platformName}>{platform.name}</h3>
                  <div className={styles.platformHandle}>{platform.handle}</div>
                  <p className={styles.platformDesc}>{platform.description}</p>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
