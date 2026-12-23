"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import { CONVERSATION_TOPICS, SOCIAL_PLATFORMS } from "@/data/portfolio";
import styles from "./Connect.module.scss";

const ICONS = {
  github: Github,
  linkedin: Linkedin,
  youtube: Youtube,
  instagram: Instagram,
};

export function Connect() {
  const [selectedTopicId, setSelectedTopicId] = useState(
    CONVERSATION_TOPICS[0].id
  );
  const [customNote, setCustomNote] = useState(CONVERSATION_TOPICS[0].template);
  const [copied, setCopied] = useState(false);

  const selectTopic = (id: string, template: string) => {
    setSelectedTopicId(id);
    setCustomNote(template);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(customNote);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="connect" className={styles.connect}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.eyebrow}>07 / CONNECTION</span>
          <h2 className={styles.title}>
            Let&apos;s create something <em>meaningful.</em>
          </h2>
          <p className={styles.subtitle}>
            I&apos;m always interested in connecting with thoughtful people who
            love technology, creativity, learning and building meaningful
            things.
          </p>
        </motion.div>

        <div className={styles.grid}>
          <div className={styles.composerCard}>
            <span className={styles.cardCode}>
              CONVERSATION STARTER // COPY &amp; SEND VIA LINKEDIN OR INSTAGRAM
            </span>

            <div
              className={styles.topicTabs}
              role="group"
              aria-label="Conversation topics"
            >
              {CONVERSATION_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  className={`${styles.topicBtn} ${
                    selectedTopicId === topic.id ? styles.topicActive : ""
                  }`}
                  onClick={() => selectTopic(topic.id, topic.template)}
                >
                  {topic.label}
                </button>
              ))}
            </div>

            <label htmlFor="intro-note" className={styles.noteLabel}>
              Tailored Intro Message
            </label>
            <textarea
              id="intro-note"
              rows={4}
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              className={styles.noteArea}
            />

            <div className={styles.composerActions}>
              <button
                type="button"
                className={styles.copyBtn}
                onClick={handleCopy}
              >
                {copied ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    <span>Copied Intro Note</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} aria-hidden="true" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>

              <a
                href="https://www.linkedin.com/in/om-c-82269a407/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryChannel}
              >
                <span>Message on LinkedIn</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.channelsCol}>
            <div className={styles.noteBanner}>
              <strong>Who I love connecting with:</strong> software developers,
              product thinkers, UI/UX designers, AI explorers, tech educators,
              founders, and students building out of curiosity.
            </div>

            <div className={styles.channelList}>
              {SOCIAL_PLATFORMS.map((platform) => {
                const Icon = ICONS[platform.id];
                return (
                  <a
                    key={platform.id}
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelCard}
                  >
                    <div className={styles.channelLeft}>
                      <span className={styles.channelIcon}>
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <div className={styles.channelName}>{platform.name}</div>
                        <div className={styles.channelHandle}>
                          {platform.handle}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={17}
                      className={styles.channelArrow}
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
