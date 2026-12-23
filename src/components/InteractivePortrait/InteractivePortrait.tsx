"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useUniverseControls } from "@/components/MotionProvider/MotionProvider";
import styles from "./InteractivePortrait.module.scss";

interface InteractivePortraitProps {
  src: string;
  alt: string;
}

const TILT_SPRING = { stiffness: 170, damping: 22, mass: 0.65 };
const GLOW_SPRING = { stiffness: 210, damping: 28, mass: 0.5 };

export function InteractivePortrait({ src, alt }: InteractivePortraitProps) {
  const { motionEnabled } = useUniverseControls();
  const stageRef = useRef<HTMLDivElement | null>(null);
  const ringsRef = useRef<SVGSVGElement | null>(null);
  const ringOuterRef = useRef<SVGCircleElement | null>(null);
  const ringMidRef = useRef<SVGEllipseElement | null>(null);
  const ringInnerRef = useRef<SVGEllipseElement | null>(null);

  const [canHover, setCanHover] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const glowPercentX = useMotionValue(50);
  const glowPercentY = useMotionValue(42);

  const smoothX = useSpring(pointerX, TILT_SPRING);
  const smoothY = useSpring(pointerY, TILT_SPRING);
  const smoothGlowX = useSpring(glowPercentX, GLOW_SPRING);
  const smoothGlowY = useSpring(glowPercentY, GLOW_SPRING);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const portraitParallaxX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitParallaxY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const backdropParallaxX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const backdropParallaxY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  const cursorSpotlight = useMotionTemplate`radial-gradient(380px circle at ${smoothGlowX}% ${smoothGlowY}%, rgba(115, 221, 245, 0.24), rgba(255, 112, 72, 0.14) 44%, transparent 74%)`;
  const rimHighlight = useMotionTemplate`radial-gradient(290px circle at ${smoothGlowX}% ${smoothGlowY}%, rgba(233, 237, 242, 0.16), transparent 68%)`;

  useEffect(() => {
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (min-width: 1024px)"
    );
    const sync = () => setCanHover(media.matches);
    sync();

    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const isInteractive = motionEnabled && canHover;

  // GSAP orbital SVG continuous rotation + smooth cursor-follow reaction
  useEffect(() => {
    const svg = ringsRef.current;
    if (!svg || !motionEnabled) return;

    const ctx = gsap.context(() => {
      if (ringOuterRef.current) {
        gsap.to(ringOuterRef.current, {
          rotation: 360,
          transformOrigin: "50% 50%",
          duration: 38,
          repeat: -1,
          ease: "none",
        });
      }
      if (ringMidRef.current) {
        gsap.to(ringMidRef.current, {
          rotation: -360,
          transformOrigin: "50% 50%",
          duration: 28,
          repeat: -1,
          ease: "none",
        });
      }
      if (ringInnerRef.current) {
        gsap.to(ringInnerRef.current, {
          rotation: 360,
          transformOrigin: "50% 50%",
          duration: 22,
          repeat: -1,
          ease: "none",
        });
      }
    }, svg);

    let quickX: gsap.QuickToFunc | null = null;
    let quickY: gsap.QuickToFunc | null = null;

    if (isInteractive) {
      quickX = gsap.quickTo(svg, "x", { duration: 0.7, ease: "power3.out" });
      quickY = gsap.quickTo(svg, "y", { duration: 0.7, ease: "power3.out" });
    }

    const onWindowMouse = (e: MouseEvent) => {
      if (!quickX || !quickY) return;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      quickX(nx * -22);
      quickY(ny * -16);
    };

    if (isInteractive) {
      window.addEventListener("mousemove", onWindowMouse, { passive: true });
    }

    return () => {
      window.removeEventListener("mousemove", onWindowMouse);
      ctx.revert();
    };
  }, [motionEnabled, isInteractive]);

  useEffect(() => {
    if (!isInteractive) {
      pointerX.set(0);
      pointerY.set(0);
      glowPercentX.set(50);
      glowPercentY.set(42);
      setIsHovered(false);
    }
  }, [isInteractive, pointerX, pointerY, glowPercentX, glowPercentY]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isInteractive || e.pointerType !== "mouse" || !stageRef.current) {
      return;
    }

    const rect = stageRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const clampedX = Math.max(0, Math.min(1, relX));
    const clampedY = Math.max(0, Math.min(1, relY));

    pointerX.set(clampedX - 0.5);
    pointerY.set(clampedY - 0.5);
    glowPercentX.set(clampedX * 100);
    glowPercentY.set(clampedY * 100);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isInteractive || e.pointerType !== "mouse") return;
    setIsHovered(true);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    pointerX.set(0);
    pointerY.set(0);
    glowPercentX.set(50);
    glowPercentY.set(42);
  };

  return (
    <motion.div
      ref={stageRef}
      className={`${styles.portraitStage} ${
        isInteractive ? styles.interactive : ""
      }`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
    >
      {/* Cinematic red-left & electric-blue-right aura */}
      <motion.div
        className={styles.portraitBackdropGlow}
        style={
          isInteractive
            ? { x: backdropParallaxX, y: backdropParallaxY }
            : undefined
        }
      />

      {/* Animated SVG Orbital Rings behind portrait */}
      <svg
        ref={ringsRef}
        className={styles.orbitalSvg}
        viewBox="0 0 600 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="orbitGradA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF7048" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#E9EDF2" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#73DDF5" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="orbitGradB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#73DDF5" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#FF7048" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        <circle
          ref={ringOuterRef}
          cx="300"
          cy="285"
          r="250"
          stroke="url(#orbitGradA)"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <ellipse
          ref={ringMidRef}
          cx="300"
          cy="285"
          rx="218"
          ry="135"
          transform="rotate(-24 300 285)"
          stroke="url(#orbitGradB)"
          strokeWidth="1.15"
        />
        <ellipse
          ref={ringInnerRef}
          cx="300"
          cy="285"
          rx="180"
          ry="98"
          transform="rotate(28 300 285)"
          stroke="rgba(233, 237, 242, 0.22)"
          strokeWidth="0.9"
          strokeDasharray="3 7"
        />
      </svg>

      {/* Soft cursor-tracking spotlight aura */}
      {isInteractive && (
        <motion.div
          className={styles.cursorGlow}
          style={{ backgroundImage: cursorSpotlight }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      )}

      {/* 3D Perspective Tilt Plane */}
      <motion.div
        className={styles.tiltPlane}
        style={
          isInteractive
            ? {
                rotateX,
                rotateY,
                x: portraitParallaxX,
                y: portraitParallaxY,
              }
            : undefined
        }
        animate={
          isInteractive ? { scale: isHovered ? 1.032 : 1 } : { scale: 1 }
        }
        transition={{ type: "spring", stiffness: 200, damping: 24 }}
      >
        <div className={styles.cutoutWrap}>
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(max-width: 768px) 85vw, (max-width: 1200px) 48vw, 620px"
            className={styles.cutoutImage}
          />

          {isInteractive && (
            <motion.div
              className={styles.rimSheen}
              style={{ backgroundImage: rimHighlight }}
              animate={{ opacity: isHovered ? 0.9 : 0 }}
              transition={{ duration: 0.3 }}
            />
          )}

          <div className={styles.bottomFade} />
        </div>
      </motion.div>
    </motion.div>
  );
}
