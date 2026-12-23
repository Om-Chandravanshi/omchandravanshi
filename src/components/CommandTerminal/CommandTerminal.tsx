"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Terminal, X } from "lucide-react";
import {
  PROJECTS,
  SITE_META,
  SKILL_CATEGORIES,
  SOCIAL_PLATFORMS,
  VISION_HORIZONS,
} from "@/data/portfolio";
import { useUniverseControls } from "@/components/MotionProvider/MotionProvider";
import styles from "./CommandTerminal.module.scss";

interface LogEntry {
  id: number;
  command: string;
  lines: string[];
  jumpTarget?: string;
}

const COMMANDS = [
  "ABOUT",
  "PROJECTS",
  "SKILLS",
  "VISION",
  "CONTENT",
  "CONNECT",
  "HELP",
  "CLEAR",
] as const;

export function CommandTerminal() {
  const { terminalOpen, setTerminalOpen } = useUniverseControls();
  const [input, setInput] = useState("");
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      command: "BOOT",
      lines: [
        `${SITE_META.name.toUpperCase()} // ${SITE_META.themeTitle}`,
        "Type a command (ABOUT, PROJECTS, SKILLS, VISION, CONTENT, CONNECT) or select one below.",
      ],
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (terminalOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [terminalOpen]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && terminalOpen) {
        setTerminalOpen(false);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [terminalOpen, setTerminalOpen]);

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toUpperCase();
    if (!cmd) return;

    if (cmd === "CLEAR") {
      setLogs([]);
      setInput("");
      return;
    }

    let lines: string[] = [];
    let jumpTarget: string | undefined;

    switch (cmd) {
      case "ABOUT":
        lines = [
          `${SITE_META.name} — ${SITE_META.identityLine}`,
          SITE_META.philosophy,
          "Pursuing science studies with a long-term aspiration toward IIT Kanpur.",
        ];
        jumpTarget = "#origin";
        break;
      case "PROJECTS":
        lines = PROJECTS.map(
          (p) => `${p.code} :: ${p.name} [${p.status}] — ${p.subtitle}`
        );
        jumpTarget = "#workshop";
        break;
      case "SKILLS":
        lines = SKILL_CATEGORIES.map(
          (cat) => `${cat.title}: ${cat.items.join(", ")}`
        );
        jumpTarget = "#mindset";
        break;
      case "VISION":
        lines = VISION_HORIZONS;
        jumpTarget = "#vision";
        break;
      case "CONTENT":
        lines = [
          `Brand: ${SITE_META.brandName}`,
          ...SOCIAL_PLATFORMS.map(
            (s) => `${s.name}: ${s.handle} (${s.role})`
          ),
        ];
        jumpTarget = "#voice";
        break;
      case "CONNECT":
        lines = [
          "Open to connecting with developers, designers, educators, founders & curious learners.",
          ...SOCIAL_PLATFORMS.map((s) => `${s.name} -> ${s.url}`),
        ];
        jumpTarget = "#connect";
        break;
      case "HELP":
        lines = [
          "Available commands: ABOUT, PROJECTS, SKILLS, VISION, CONTENT, CONNECT, CLEAR",
        ];
        break;
      default:
        lines = [
          `Unknown command "${cmd}". Try HELP, ABOUT, PROJECTS, SKILLS, VISION, CONTENT, or CONNECT.`,
        ];
    }

    setLogs((prev) => [
      ...prev,
      { id: Date.now(), command: cmd, lines, jumpTarget },
    ]);
    setInput("");
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
  };

  const jumpTo = (target: string) => {
    setTerminalOpen(false);
    const el = document.querySelector(target);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {terminalOpen && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setTerminalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Builder Terminal"
        >
          <motion.div
            className={styles.panel}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.topBar}>
              <div className={styles.titleRow}>
                <Terminal size={15} aria-hidden="true" />
                <span>OM.UNIVERSE // COMMAND SHELL</span>
              </div>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setTerminalOpen(false)}
                aria-label="Close terminal"
              >
                <X size={18} />
              </button>
            </div>

            <div className={styles.quickPills}>
              {COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  className={styles.pill}
                  onClick={() => runCommand(cmd)}
                >
                  {cmd}
                </button>
              ))}
            </div>

            <div className={styles.output} aria-live="polite">
              {logs.map((entry) => (
                <div key={entry.id} className={styles.entry}>
                  <div className={styles.entryCmd}>&gt; {entry.command}</div>
                  {entry.lines.map((line, i) => (
                    <p key={i} className={styles.entryLine}>
                      {line}
                    </p>
                  ))}
                  {entry.jumpTarget && (
                    <button
                      type="button"
                      className={styles.jumpBtn}
                      onClick={() => jumpTo(entry.jumpTarget!)}
                    >
                      <span>Navigate to section</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <form className={styles.promptForm} onSubmit={handleSubmit}>
              <span className={styles.caret} aria-hidden="true">
                $
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type ABOUT, PROJECTS, SKILLS, VISION..."
                className={styles.input}
                aria-label="Terminal command input"
              />
              <button type="submit" className={styles.runBtn}>
                RUN
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
