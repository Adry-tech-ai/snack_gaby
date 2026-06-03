"use client";

import LoginGerenteMovil from "./LoginGerenteMovil";
import BienvenidaGerenteMovil from "./BienvenidaGerenteMovil";

import styles from "./Win_gerente.module.css";
import Win_panel_gerente from "./Win_panel_gerente";

export default function Win_gerente() {
  return (
    <div className={styles.winGerente}>
      <section className={styles.block}>
        <LoginGerenteMovil />
      </section>

      <section className={styles.block}>
        <BienvenidaGerenteMovil/>
      </section>

      <section className={styles.block}>
        <Win_panel_gerente/>
      </section>
    </div>
  );
}