import ImagePlaceholder from "./ImagePlaceholder";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.section}>
      <div className={styles.copy}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Psicologia &amp; Neuropsicologia em Brasília
        </div>
        <h1 className={styles.title}>Cuidar do corpo e da mente, em um só lugar.</h1>
        <p className={styles.lead}>
          Um ambiente acolhedor para crianças, adolescentes, adultos e idosos — com uma equipe
          técnica dedicada ao seu bem-estar emocional e cognitivo.
        </p>
        <div className={styles.ctaRow}>
          <a className={styles.primaryCta} href="#agendamentos">
            Agendar Consulta
          </a>
          <a className={styles.secondaryCta} href="#servicos">
            Conheça os Serviços
          </a>
        </div>
        <div className={styles.stats}>
          <div>
            <div className={styles.statValue}>5</div>
            <div className={styles.statLabel}>especialidades</div>
          </div>
          <div>
            <div className={styles.statValue}>todas</div>
            <div className={styles.statLabel}>as idades</div>
          </div>
          <div>
            <div className={styles.statValue}>7</div>
            <div className={styles.statLabel}>dias por semana</div>
          </div>
        </div>
      </div>

      <div className={styles.photoWrap}>
        <div className={styles.photoBacking} />
        <div className={styles.photoFrame}>
          <ImagePlaceholder shape="rect" caption="Foto acolhedora do consultório" />
        </div>
      </div>
    </section>
  );
}
