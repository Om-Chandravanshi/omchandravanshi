"use client";

import { useEffect, useRef } from "react";
import { useUniverseControls } from "@/components/MotionProvider/MotionProvider";
import styles from "./AtmosphericCanvas.module.scss";

interface Star {
  x: number;
  y: number;
  depth: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  tone: "silver" | "cyan" | "ember";
}

export function AtmosphericCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { motionEnabled } = useUniverseControls();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;
    let smoothX = 0;
    let smoothY = 0;

    const isTouchDevice = window.matchMedia(
      "(hover: none), (pointer: coarse)"
    ).matches;

    const stars: Star[] = Array.from({ length: 86 }, (_, idx) => ({
      x: Math.random(),
      y: Math.random(),
      depth: 0.25 + Math.random() * 0.85,
      radius: idx % 9 === 0 ? 1.55 : 0.65 + Math.random() * 0.85,
      baseAlpha: 0.22 + Math.random() * 0.55,
      twinkleSpeed: 0.012 + Math.random() * 0.025,
      phase: Math.random() * Math.PI * 2,
      tone: idx % 11 === 0 ? "ember" : idx % 5 === 0 ? "cyan" : "silver",
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isTouchDevice || e.pointerType !== "mouse") return;
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    resize();
    window.addEventListener("resize", resize);
    if (!isTouchDevice) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
    }

    let frame = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      smoothX += (pointerX - smoothX) * 0.045;
      smoothY += (pointerY - smoothY) * 0.045;

      for (const s of stars) {
        if (motionEnabled) {
          s.phase += s.twinkleSpeed;
          s.y -= 0.000045 * s.depth;
          if (s.y < 0) s.y = 1;
        }

        const twinkle = motionEnabled ? 0.65 + 0.35 * Math.sin(s.phase) : 0.85;
        const alpha = Math.min(1, s.baseAlpha * twinkle);
        const px = s.x * width + smoothX * s.depth * 24;
        const py = s.y * height + smoothY * s.depth * 18;

        ctx.fillStyle =
          s.tone === "cyan"
            ? `rgba(115, 221, 245, ${alpha})`
            : s.tone === "ember"
              ? `rgba(255, 112, 72, ${alpha})`
              : `rgba(233, 237, 242, ${alpha})`;

        ctx.beginPath();
        ctx.arc(px, py, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (motionEnabled) {
        frame += 1;
        animationFrameId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [motionEnabled]);

  return (
    <div className={styles.wrapper} aria-hidden="true">
      <div className={styles.staticGlow} />
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
