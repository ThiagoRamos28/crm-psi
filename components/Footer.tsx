import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <>
      <div id="agendamentos" className={styles.agendamentosAnchor} />
      <footer className={styles.footer}>
        <div className={styles.grid}>
          <div>
            <div className={styles.brandRow}>
              <div className={styles.mark}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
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
            <div className={styles.desc}>
              Clínica especializada em psicologia e neuropsicologia, cuidando de todas as idades
              com acolhimento e técnica.
            </div>
          </div>

          <div>
            <div className={styles.colLabel}>Navegação</div>
            <div className={styles.linkList}>
              <a href="#servicos">Serviços</a>
              <a href="#planos">Planos</a>
              <a href="#contato">Contato</a>
              <a href="/crm">Entrar (equipe)</a>
            </div>
          </div>

          <div>
            <div className={styles.colLabel}>Contato</div>
            <div className={styles.contactText}>
              (61) 99803-6582
              <br />
              contato@clinicacorpoemente.com
              <br />
              @clinicacorpoemente_
            </div>
          </div>
        </div>
        <div className={styles.bottomBar}>© 2026 Clínica Corpo e Mente. Todos os direitos reservados.</div>
      </footer>
    </>
  );
}
