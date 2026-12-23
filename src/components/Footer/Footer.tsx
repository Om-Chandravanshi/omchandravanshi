import { ArrowUpRight } from "lucide-react";
import { SITE_META, SOCIAL_PLATFORMS } from "@/data/portfolio";
import styles from "./Footer.module.scss";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brandCol}>
            <div className={styles.name}>{SITE_META.name}</div>
            <p className={styles.tagline}>{SITE_META.tagline}</p>
            <p className={styles.closing}>{SITE_META.closingStatement}</p>
          </div>

          <div className={styles.linksCol}>
            <span className={styles.colTitle}>PLATFORMS</span>
            <ul className={styles.linkList}>
              {SOCIAL_PLATFORMS.map((platform) => (
                <li key={platform.id}>
                  <a
                    href={platform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                  >
                    <span>{platform.name}</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linksCol}>
            <span className={styles.colTitle}>LIVE DEPLOYMENTS</span>
            <ul className={styles.linkList}>
              <li>
                <a
                  href="https://devkit-36994.web.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  <span>DevKit Prototype</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://plan-zen78.web.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  <span>PlanZen Prototype</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://babashyameventmanagement.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  <span>Baba Shyam Events</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://omchandrvanshisite.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  <span>Portfolio v1 (Netlify)</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            &copy; {year} {SITE_META.name}. Crafted in The Builder&apos;s
            Universe.
          </span>
          <a href="#top" className={styles.backTop}>
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
