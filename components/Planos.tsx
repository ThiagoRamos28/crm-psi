import { planCards } from "@/lib/content";
import styles from "./Planos.module.css";

export default function Planos() {
  return (
    <section id="planos" className={styles.section}>
      <div className={styles.inner}>
        <div>
          <div className={styles.eyebrow}>Planos</div>
          <h2 className={styles.title}>Convênios e valores particulares</h2>
          <p className={styles.lead}>
            Trabalhamos com os principais convênios da região e também com atendimento
            particular, com valores acessíveis por especialidade.
          </p>
          <a className={styles.cta} href="#contato">
            Consultar convênio
          </a>
        </div>
        <div className={styles.cards}>
          {planCards.map((plan) => (
            <div key={plan.name} className={styles.card}>
              <div>
                <div className={styles.name}>{plan.name}</div>
                <div className={styles.detail}>{plan.detail}</div>
              </div>
              <div className={styles.price}>{plan.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
