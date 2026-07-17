import { services } from "@/lib/content";
import styles from "./Servicos.module.css";

export default function Servicos() {
  return (
    <section id="servicos" className={styles.section}>
      <div id="departamentos" className={styles.anchor} />
      <div className={styles.header}>
        <div className={styles.eyebrow}>Departamentos</div>
        <h2 className={styles.title}>Serviços e especialidades</h2>
        <p className={styles.lead}>Cuidado especializado para cada etapa da vida.</p>
      </div>
      <div className={styles.grid}>
        {services.map((svc) => (
          <div key={svc.name} className={styles.card}>
            {svc.soon && <div className={styles.soonBadge}>em breve</div>}
            <div className={styles.icon}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d={svc.iconPath}
                  stroke="var(--petrol-600)"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className={styles.name}>{svc.name}</div>
            <div className={styles.desc}>{svc.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
