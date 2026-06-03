"use client";

import LoginGerenteMovil from "./LoginGerenteMovil";
import BienvenidaGerenteMovil from "./BienvenidaGerenteMovil";

import styles from "./Win_gerente.module.css";

export default function Win_gerente() {
  return (
    <div className={styles.winGerente}>
      <section className={styles.block}>
        <LoginGerenteMovil />
      </section>

      <section className={styles.block}>
        <BienvenidaGerenteMovil/>
      </section>
    </div>
  );
}