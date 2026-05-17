import Image from "next/image";
import Link from "next/link";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer>
      <div className={styles.footerTop}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.brandLogo}>
              <Image
                src="/assets/Logo-transparent.webp"
                alt="NRMB"
                width={38}
                height={38}
              />
              <span className={styles.brandName}>
                Naveen Reddy Marriage Bureau
              </span>
            </div>
            <p>
              Serving the Reddy community with trust, honour and dedication
              since 2000. Making happy marriages happen throughout Telangana and
              beyond.
            </p>
          </div>
          <div className={styles.col}>
            <h4>Quick Links</h4>
            <ul>
              {[
                ["About", "/about"],
                ["Membership", "/membership"],
                ["Happy Stories", "/stories"],
                ["Branches", "/branches"],
                ["Contact", "/contact"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.col}>
            <h4>Legal</h4>
            <ul>
              {[
                ["Privacy Policy", "/privacy"],
                ["Terms & Conditions", "/terms"],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.contactRow}>
          Head of Bureau: Mr. Naveen Reddy Ravula{" · "}
          <a href="tel:+919848221166">+91 98482 21166</a>
          {" · "}Governing Law: Hyderabad, Telangana, India
        </div>
      </div>
      <div className={styles.footerBottom}>
        <p>
          © {new Date().getFullYear()} Naveen Reddy Marriage Bureau. All rights
          reserved. · Exclusively for Reddy Community · Hindu Religion. ·
        </p>
        <p style={{ fontStyle: "normal", fontSize: "0.78rem" }}>
          <a
            href="tel:+917207999985"
            style={{ color: "rgba(255,217,160,0.75)", textDecoration: "none" }}
          >
            +91 72079 99985
          </a>
          {" · "}
          <a
            href="tel:+919848221166"
            style={{ color: "rgba(255,217,160,0.75)", textDecoration: "none" }}
          >
            +91 98482 21166
          </a>
        </p>
      </div>
    </footer>
  );
}
