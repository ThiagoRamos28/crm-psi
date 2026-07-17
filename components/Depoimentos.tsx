import ImagePlaceholder from "./ImagePlaceholder";
import { testimonials } from "@/lib/content";
import styles from "./Depoimentos.module.css";

export default function Depoimentos() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <div className={styles.eyebrow}>Depoimentos</div>
        <h2 className={styles.title}>O que nossos pacientes dizem</h2>
      </div>
      <div className={styles.grid}>
        {testimonials.map((t) => (
          <div key={t.slotId} className={styles.card}>
            <div className={styles.stars}>
              {Array.from({ length: t.stars }).map((_, i) => (
                <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="var(--gold-500)">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01z" />
                </svg>
              ))}
            </div>
            <div className={styles.quote}>&ldquo;{t.quote}&rdquo;</div>
            <div className={styles.person}>
              <div className={styles.avatar}>
                <ImagePlaceholder shape="circle" caption="Foto" />
              </div>
              <div>
                <div className={styles.name}>{t.name}</div>
                <div className={styles.role}>{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
