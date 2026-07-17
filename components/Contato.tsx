"use client";

import { useState } from "react";
import { hours } from "@/lib/content";
import styles from "./Contato.module.css";

type FormState = { nome: string; email: string; tel: string; msg: string };

const EMPTY_FORM: FormState = { nome: "", email: "", tel: "", msg: "" };

export default function Contato() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);

  const setField =
    (field: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((s) => ({ ...s, [field]: e.target.value }));

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm(EMPTY_FORM);
    }, 2200);
  };

  return (
    <section id="contato" className={styles.section}>
      <div className={styles.inner}>
        <div>
          <div className={styles.eyebrow}>Contato</div>
          <h2 className={styles.title}>Fale com a nossa recepção</h2>
          <div className={styles.infoList}>
            <div className={`${styles.infoRow} ${styles.infoRowTop}`}>
              <div className={styles.infoIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 1118 0z"
                    stroke="var(--petrol-600)"
                    strokeWidth="1.8"
                  />
                  <circle cx="12" cy="10" r="3" stroke="var(--petrol-600)" strokeWidth="1.8" />
                </svg>
              </div>
              <div className={styles.infoText}>
                Taguatinga Norte, QNG 32 Lote 21
                <br />
                Brasília - DF, 72130-320
              </div>
            </div>
            <div className={styles.infoRow}>
              <div className={styles.infoIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.68 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.32 1.85.55 2.81.68A2 2 0 0122 16.92z"
                    stroke="var(--petrol-600)"
                    strokeWidth="1.8"
                  />
                </svg>
              </div>
              <div className={styles.infoText}>(61) 99803-6582</div>
            </div>
            <div className={styles.infoRow}>
              <div className={styles.infoIcon}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="14" rx="2" stroke="var(--petrol-600)" strokeWidth="1.8" />
                  <path d="M3 7l9 6 9-6" stroke="var(--petrol-600)" strokeWidth="1.8" />
                </svg>
              </div>
              <div className={styles.infoText}>contato@clinicacorpoemente.com</div>
            </div>
          </div>

          <div className={styles.hoursBox}>
            <div className={styles.hoursLabel}>Horário de funcionamento</div>
            {hours.map((h) => (
              <div key={h.day} className={styles.hoursRow}>
                <span>{h.day}</span>
                <span>{h.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.formCard}>
          <form className={styles.form} onSubmit={submitForm}>
            <div>
              <label className={styles.label} htmlFor="nome">
                Nome
              </label>
              <input
                id="nome"
                className={styles.input}
                value={form.nome}
                onChange={setField("nome")}
                placeholder="Seu nome completo"
              />
            </div>
            <div>
              <label className={styles.label} htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                className={styles.input}
                value={form.email}
                onChange={setField("email")}
                placeholder="voce@email.com"
              />
            </div>
            <div>
              <label className={styles.label} htmlFor="tel">
                Telefone
              </label>
              <input
                id="tel"
                className={styles.input}
                value={form.tel}
                onChange={setField("tel")}
                placeholder="(61) 90000-0000"
              />
            </div>
            <div>
              <label className={styles.label} htmlFor="msg">
                Mensagem
              </label>
              <textarea
                id="msg"
                className={styles.textarea}
                rows={4}
                value={form.msg}
                onChange={setField("msg")}
                placeholder="Digite sua mensagem..."
              />
            </div>
            <button className={styles.submit} type="submit" disabled={submitted}>
              {submitted ? "Mensagem enviada ✓" : "Enviar mensagem"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
