"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Github,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";
import { AtmosphericCanvas } from "@/components/AtmosphericCanvas/AtmosphericCanvas";
import { InteractivePortrait } from "@/components/InteractivePortrait/InteractivePortrait";
import { MagneticWrapper } from "@/components/MagneticWrapper/MagneticWrapper";
import { useUniverseControls } from "@/components/MotionProvider/MotionProvider";
import { SITE_META, SOCIAL_PLATFORMS } from "@/data/portfolio";
import styles from "./Hero.module.scss";

const ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  youtube: Youtube,
  instagram: Instagram,
};

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const coordsLayerRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const { motionEnabled } = useUniverseControls();

  useEffect(() => {
    if (!motionEnabled || !heroRef.current) return;

    const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -36,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, heroRef);

    let quickCoordsX: gsap.QuickToFunc | null = null;
    let quickCoordsY: gsap.QuickToFunc | null = null;

    if (!isTouch && coordsLayerRef.current) {
      quickCoordsX = gsap.quickTo(coordsLayerRef.current, "x", {
        duration: 0.9,
        ease: "power3.out",
      });
      quickCoordsY = gsap.quickTo(coordsLayerRef.current, "y", {
        duration: 0.9,
        ease: "power3.out",
      });
    }

    const onMouseMove = (e: MouseEvent) => {
      if (!quickCoordsX || !quickCoordsY) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      quickCoordsX(nx * 26);
      quickCoordsY(ny * 18);
    };

    if (!isTouch) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      ctx.revert();
    };
  }, [motionEnabled]);

  return (
    <section
      ref={heroRef}
      id="top"
      className={styles.hero}
      aria-label="Introduction"
    >
      {/* Architectural 4-column hairline grid */}
      <div className={styles.heroGrid} aria-hidden="true" />

      {/* Subtle starfield canvas & dual red/blue lighting */}
      <AtmosphericCanvas />

      {/* Floating technical coordinates & telemetry layer */}
      <div
        ref={coordsLayerRef}
        className={styles.floatingTelemetry}
        aria-hidden="true"
      >
        <span className={styles.coordTopRight}>
          SYS.OPTICS // R:255 · C:115 · 60FPS
        </span>
        <span className={styles.coordMidLeft}>
          UNIVERSE // EDITION 02 · BUILDER_MODE
        </span>
      </div>

      {/* Interactive 3D Cutout Portrait + Orbital SVG Rings */}
      <InteractivePortrait
        src="/images/om-cutout.png"
        alt="Om Chandrvanshi portrait with cinematic red and blue lighting"
      />

      <div className={styles.heroTopline}>
        <span>
          <i className={styles.liveDot} aria-hidden="true" />
          DEVELOPER. DESIGNER. BUILDER. EDUCATOR.
        </span>
        <span className={styles.toplineRight}>
          {SITE_META.themeTitle} · {SITE_META.brandName.toUpperCase()}
        </span>
      </div>

      <div ref={contentRef} className={styles.heroContent}>
        <motion.span
          className={styles.kicker}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.kickerCross} aria-hidden="true">
            +
          </span>
          <span>{SITE_META.tagline}</span>
        </motion.span>

        <h1 className={styles.headline}>
          <span className={styles.lineMask}>
            <motion.span
              className={styles.revealLine}
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <em>Om Chandrvanshi</em>
            </motion.span>
          </span>
        </h1>

        <motion.div
          className={styles.heroDescription}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: 0.24,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className={styles.leadCopy}>
            Exploring the intersection of technology, creativity and
            intelligence. Turning curiosity into digital experiences.
          </p>

          <div className={styles.heroActions}>
            <MagneticWrapper strength={0.32}>
              <a href="#connect" className={styles.primaryCta}>
                <span>Let&apos;s start a conversation</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </MagneticWrapper>

            <MagneticWrapper strength={0.24}>
              <a href="#workshop" className={styles.pillLink}>
                <span>Explore my work</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </MagneticWrapper>
          </div>

          <div className={styles.socialStrip}>
            {SOCIAL_PLATFORMS.map((platform) => {
              const Icon = ICON_MAP[platform.id];
              return (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialChip}
                  aria-label={`${platform.name} (${platform.handle})`}
                >
                  <Icon size={14} aria-hidden="true" />
                  <span>{platform.name}</span>
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className={styles.sideNote} aria-hidden="true">
        <span>01 / PRESENCE</span>
        <span>
          FULL-STACK
          <br />
          UI/UX DESIGN
          <br />
          PRODUCT THINKING
          <br />
          TECH EDUCATION
        </span>
      </div>

      <div className={styles.heroBottom}>
        <a href="#origin" className={styles.scrollCue}>
          <span className={styles.scrollLine} aria-hidden="true" />
          <span>SCROLL TO DISCOVER</span>
        </a>
        <span className={styles.bottomCenter}>
          LEARN CONTINUOUSLY · BUILD PRACTICALLY
        </span>
        <a href="#workshop" className={styles.bottomEdition}>
          AN ONGOING EXPLORATION ↗
        </a>
      </div>
    </section>
  );
}
