"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  FileCode2,
  FolderGit2,
  Layers,
  X,
} from "lucide-react";
import { PROJECTS, ProjectItem, ProjectStatus } from "@/data/portfolio";
import styles from "./Projects.module.scss";

type FilterOption = "ALL" | "LIVE" | "IN PROGRESS" | "CONCEPTS & LABS";

const FILTER_TABS: FilterOption[] = [
  "ALL",
  "LIVE",
  "IN PROGRESS",
  "CONCEPTS & LABS",
];

function matchesFilter(status: ProjectStatus, filter: FilterOption): boolean {
  if (filter === "ALL") return true;
  if (filter === "LIVE") return status === "Live" || status === "Live Prototype";
  if (filter === "IN PROGRESS") return status === "In Development";
  return status === "Product Concept" || status === "Experiment";
}

function getStatusClass(status: ProjectStatus): string {
  switch (status) {
    case "Live":
    case "Live Prototype":
      return styles.statusLive;
    case "In Development":
      return styles.statusDev;
    case "Experiment":
      return styles.statusExperiment;
    default:
      return styles.statusConcept;
  }
}

function getHostLabel(project: ProjectItem): string {
  if (project.liveUrl) {
    return project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }
  return `${project.id}.concept`;
}

export function Projects() {
  const [filter, setFilter] = useState<FilterOption>("ALL");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const filtered = PROJECTS.filter((p) => matchesFilter(p.status, filter));

  return (
    <section id="workshop" className={styles.workshop}>
      <div className={styles.container}>
        <div className={styles.sectionLabel}>
          <span>02 / SELECTED WORK &amp; WORKSHOP</span>
          <span>BUILT. EXPLORED. PUT INTO THE WORLD.</span>
        </div>

        <div className={styles.topRow}>
          <motion.div
            className={styles.header}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className={styles.title}>
              Ideas are everywhere.
              <br />
              <em>Building is the difference.</em>
            </h2>
            <p className={styles.subtitle}>
              Verified builds, live prototypes, active works-in-progress, and
              product concepts—each labeled with its honest current stage.
            </p>
          </motion.div>

          <div
            className={styles.filters}
            role="tablist"
            aria-label="Filter projects by stage"
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                className={`${styles.filterBtn} ${
                  filter === tab ? styles.filterActive : ""
                }`}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {filtered.map((project, idx) => (
            <motion.article
              key={project.id}
              className={`${styles.card} ${styles[`accent_${project.accent}`]}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (idx % 2) * 0.06 }}
            >
              {/* Architectural browser-framed preview surface */}
              <div className={styles.browserFrame}>
                <div className={styles.browserBar}>
                  <span className={styles.trafficDots} aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className={styles.hostLabel}>
                    {getHostLabel(project)}
                  </span>
                  <span
                    className={`${styles.statusBadge} ${getStatusClass(
                      project.status
                    )}`}
                  >
                    {project.status}
                  </span>
                </div>

                <div className={styles.schematicStage}>
                  <div className={styles.schematicGrid} aria-hidden="true" />
                  <div className={styles.stageCenter}>
                    <Layers size={24} strokeWidth={1.4} aria-hidden="true" />
                    <span className={styles.stageName}>{project.name}</span>
                    <span className={styles.stageSub}>{project.subtitle}</span>
                  </div>
                  <div className={styles.artifactFooter}>
                    <span>{project.category.toUpperCase()}</span>
                    <span>{project.code}</span>
                  </div>
                </div>
              </div>

              <div className={styles.cardCaption}>
                <span className={styles.workNumber}>
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <div className={styles.captionBody}>
                  <span className={styles.eyebrow}>{project.category}</span>
                  <h3 className={styles.cardTitle}>{project.name}</h3>
                  <p className={styles.cardSummary}>{project.summary}</p>

                  <ul className={styles.techList}>
                    {project.technologies.map((tech) => (
                      <li key={tech} className={styles.techTag}>
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className={styles.cardActions}>
                    <button
                      type="button"
                      className={styles.caseStudyBtn}
                      onClick={() => setSelectedProject(project)}
                    >
                      <FileCode2 size={14} aria-hidden="true" />
                      <span>Explore case study</span>
                    </button>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.liveLink}
                      >
                        <span>Visit live</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className={styles.githubBanner}>
          <div className={styles.githubText}>
            <FolderGit2 size={18} aria-hidden="true" />
            <span>
              Explore repositories, experiments, and ongoing code updates on
              GitHub.
            </span>
          </div>
          <a
            href="https://github.com/Om-Chandravanshi"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.githubBtn}
          >
            <span>github.com/Om-Chandravanshi</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className={styles.modalBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              className={styles.modal}
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.modalHeader}>
                <div>
                  <div className={styles.modalMeta}>
                    <span>{selectedProject.code}</span>
                    <span>//</span>
                    <span>{selectedProject.status}</span>
                    <span>//</span>
                    <span>{selectedProject.category}</span>
                  </div>
                  <h3 id="case-study-title" className={styles.modalTitle}>
                    {selectedProject.name} — {selectedProject.subtitle}
                  </h3>
                </div>
                <button
                  type="button"
                  className={styles.modalClose}
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                >
                  <X size={20} />
                </button>
              </div>

              <div className={styles.modalBody}>
                <div className={styles.studyGrid}>
                  <div className={styles.studyBlock}>
                    <h4>01 // THE PROBLEM</h4>
                    <p>{selectedProject.caseStudy.problem}</p>
                  </div>
                  <div className={styles.studyBlock}>
                    <h4>02 // TARGET USER</h4>
                    <p>{selectedProject.caseStudy.targetUser}</p>
                  </div>
                  <div className={styles.studyBlock}>
                    <h4>03 // ORIGINAL IDEA</h4>
                    <p>{selectedProject.caseStudy.originalIdea}</p>
                  </div>
                  <div className={styles.studyBlock}>
                    <h4>04 // PRODUCT VISION</h4>
                    <p>{selectedProject.caseStudy.productVision}</p>
                  </div>
                </div>

                <div className={styles.studyBlockFull}>
                  <h4>05 // FEATURES &amp; USER WORKFLOWS</h4>
                  <ul className={styles.workflowList}>
                    {selectedProject.caseStudy.featuresAndWorkflows.map(
                      (item) => (
                        <li key={item}>{item}</li>
                      )
                    )}
                  </ul>
                </div>

                <div className={styles.studyGrid}>
                  <div className={styles.studyBlock}>
                    <h4>06 // OM&apos;S PERSONAL CONTRIBUTION</h4>
                    <p>{selectedProject.caseStudy.contribution}</p>
                  </div>
                  <div className={styles.studyBlock}>
                    <h4>07 // TECHNOLOGIES USED</h4>
                    <div className={styles.modalTags}>
                      {selectedProject.technologies.map((tech) => (
                        <span key={tech} className={styles.techTag}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className={styles.studyBlock}>
                    <h4>08 // DESIGN &amp; ENGINEERING DECISIONS</h4>
                    <p>
                      {selectedProject.caseStudy.designAndEngineeringDecisions}
                    </p>
                  </div>
                  <div className={styles.studyBlock}>
                    <h4>09 // CHALLENGES &amp; LEARNINGS</h4>
                    <p>{selectedProject.caseStudy.challengesAndLearnings}</p>
                  </div>
                </div>

                <div className={styles.studyFooter}>
                  <div>
                    <span className={styles.nextLabel}>
                      10 // CURRENT STATUS &amp; NEXT STEPS
                    </span>
                    <p className={styles.nextText}>
                      {selectedProject.caseStudy.statusAndNext}
                    </p>
                  </div>
                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.modalLiveBtn}
                    >
                      <span>Open Live Deployment</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
