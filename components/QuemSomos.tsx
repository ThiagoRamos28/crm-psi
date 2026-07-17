import ImagePlaceholder from "./ImagePlaceholder";
import { quemSomosPoints } from "@/lib/content";
import styles from "./QuemSomos.module.css";

export default function QuemSomos() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.photo}>
          <ImagePlaceholder shape="rect" caption="Foto da equipe clínica" />
        </div>
        <div>
          <div className={styles.eyebrow}>Quem somos</div>
          <h2 className={styles.title}>Uma equipe acolhedora, com competência técnica</h2>
          <p className={styles.lead}>
            O Espaço Clínico Corpo e Mente reúne profissionais de psicologia, psicopedagogia,
            neuropsicologia, fonoaudiologia e nutrição, atendendo crianças, adolescentes, adultos
            e idosos com cuidado individualizado.
          </p>
          <div className={styles.points}>
            {quemSomosPoints.map((pt) => (
              <div key={pt} className={styles.point}>
                <div className={styles.pointIcon}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 6L9 17l-5-5"
                      stroke="var(--petrol-600)"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className={styles.pointText}>{pt}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
