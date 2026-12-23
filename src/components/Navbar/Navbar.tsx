"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, Pause, Play, Terminal, X } from "lucide-react";
import { CHAPTER_NAV, SITE_META } from "@/data/portfolio";
import { useUniverseControls } from "@/components/MotionProvider/MotionProvider";
import styles from "./Navbar.module.scss";

const NAV_ITEMS = [
  { id: "origin", number: "01", label: "ORIGIN" },
  { id: "mindset", number: "02", label: "MINDSET" },
  { id: "workshop", number: "03", label: "WORK" },
  { id: "process", number: "04", label: "PROCESS" },
  { id: "voice", number: "05", label: "CONTENT" },
  { id: "vision", number: "06", label: "VISION" },
  { id: "connect", number: "07", label: "LET'S CONNECT" },
] as const;

export function Navbar() {
  const { motionEnabled, toggleMotion, setTerminalOpen } =
    useUniverseControls();
  const [activeChapter, setActiveChapter] = useState<string>("origin");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    CHAPTER_NAV.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveChapter(id);
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <motion.div
          className={styles.progressBar}
          style={{ scaleX }}
          aria-hidden="true"
        />

        <div className={styles.inner}>
          <a
            href="#top"
            className={styles.wordmark}
            aria-label="Om Chandrvanshi — Back to top"
          >
            <span className={styles.brandName}>Om Chandrvanshi</span>
            <span className={styles.brandSub}>{SITE_META.brandName}</span>
          </a>

          <nav className={styles.desktopNav} aria-label="Main navigation">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeChapter === item.id;
              const isConnect = item.id === "connect";
              return (
                <span key={item.id} className={styles.navItemWrap}>
                  {idx > 0 && (
                    <span className={styles.separator} aria-hidden="true">
                      |
                    </span>
                  )}
                  <a
                    href={`#${item.id}`}
                    className={`${styles.navLink} ${
                      isActive ? styles.active : ""
                    } ${isConnect ? styles.connectLink : ""}`}
                  >
                    <span>{item.label}</span>
                  </a>
                </span>
              );
            })}
          </nav>

          <button
            type="button"
            className={styles.mobileToggle}
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            <span>{mobileOpen ? "Close" : "Menu"}</span>
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        {mobileOpen && (
          <nav className={styles.mobileMenu} aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`${styles.mobileLink} ${
                  activeChapter === item.id ? styles.active : ""
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <span>
                  <span className={styles.navNum}>{item.number}</span>{" "}
                  {item.label}
                </span>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        )}
      </header>

      <div className={styles.floatingDock}>
        <button
          type="button"
          className={styles.dockBtn}
          onClick={() => setTerminalOpen(true)}
          aria-label="Open interactive command terminal"
          title="Command Terminal (Ctrl+K or /)"
        >
          <Terminal size={12} aria-hidden="true" />
          <span>CMD</span>
        </button>

        <button
          type="button"
          className={`${styles.dockBtn} ${!motionEnabled ? styles.muted : ""}`}
          onClick={toggleMotion}
          aria-pressed={!motionEnabled}
          aria-label={
            motionEnabled ? "Turn off animations" : "Turn on animations"
          }
        >
          {motionEnabled ? (
            <Pause size={11} aria-hidden="true" />
          ) : (
            <Play size={11} aria-hidden="true" />
          )}
          <span>{motionEnabled ? "MOTION ON" : "MOTION OFF"}</span>
        </button>
      </div>
    </>
  );
}
