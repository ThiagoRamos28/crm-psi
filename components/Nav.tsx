"use client";

import { useState } from "react";
import styles from "./Nav.module.css";

const NAV_LINKS = [
  { href: "#departamentos", label: "Departamentos" },
  { href: "#contato", label: "Contato" },
  { href: "#planos", label: "Planos" },
  { href: "#agendamentos", label: "Agendamentos" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <div className={styles.brand}>
          <div className={styles.mark}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 21s-7.5-4.6-10-9.3C.4 8.2 2 4.5 5.6 4.1c2-.2 3.8.8 4.9 2.4C11.6 4.9 13.4 3.9 15.4 4.1c3.6.4 5.2 4.1 3.6 7.6C16.5 16.4 12 21 12 21z"
                stroke="white"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className={styles.brandName}>Corpo &amp; Mente</div>
        </div>

        <nav className={styles.links}>
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>

        <div className={styles.actions}>
          <a className={styles.enter} href="/crm">
            Entrar
          </a>
          <a className={styles.cta} href="#agendamentos">
            Agendar Consulta
          </a>
        </div>

        <button
          className={styles.burger}
          aria-label="Abrir menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 6h18M3 12h18M3 18h18"
              stroke="oklch(25% 0.02 240)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <div className={`${styles.mobilePanel} ${open ? styles.mobilePanelOpen : ""}`}>
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <a className={styles.enter} href="/crm">
          Entrar
        </a>
        <a className={styles.cta} href="#agendamentos" onClick={() => setOpen(false)}>
          Agendar Consulta
        </a>
      </div>
    </header>
  );
}
