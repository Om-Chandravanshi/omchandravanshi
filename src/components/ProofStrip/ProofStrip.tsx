import { ArrowUpRight } from "lucide-react";
import styles from "./ProofStrip.module.scss";

export function ProofStrip() {
  return (
    <section className={styles.strip} aria-label="Verified focus highlights">
      <div className={styles.cell}>
        <strong>
          04<span>+</span>
        </strong>
        <p>Live web deployments &amp; interactive prototypes shipped online</p>
      </div>

      <div className={styles.cell}>
        <strong>03</strong>
        <p>Connected disciplines: Builder, UI/UX Thinker &amp; Tech Educator</p>
      </div>

      <div className={styles.cell}>
        <strong>06</strong>
        <p>Stage product workflow from problem framing to iteration</p>
      </div>

      <a href="#workshop" className={styles.ctaCell}>
        <span>
          THE IDEAS.
          <br />
          THE REAL BUILDS.
        </span>
        <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </section>
  );
}
