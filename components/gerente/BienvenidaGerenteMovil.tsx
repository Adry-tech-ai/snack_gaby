"use client";

import styles from "./BienvenidaGerenteMovil.module.css";

type Props = {
  nombre?: string;
  /** Opcional, por si luego quieres navegar al panel */
  onEntrar?: () => void;
};

export default function BienvenidaGerenteMovil({
  nombre = "Gerente",
  onEntrar,
}: Props) {
  return (
    <div className={styles.screen}>
      <main className={styles.container}>
        <div className={styles.brand}>
          <img src="/logoSnack.png" alt="Snack Gaby" className={styles.logo} />

          <h1 className={styles.title}>Gestión Snack</h1>
          <p className={styles.subtitle}>Bienvenido querido {nombre}</p>
        </div>

        <div className={styles.dots} aria-hidden="true">
          <span className={styles.dotActive} />
          <span className={styles.dot} />
          <span className={styles.dot} />
        </div>

        <button type="button" className={styles.cta} onClick={onEntrar}>
          Entrar al Panel
        </button>
      </main>
    </div>
  );
}