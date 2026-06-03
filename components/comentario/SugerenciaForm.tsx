import styles from "./SugerenciaForm.module.css";

export default function SugerenciaForm() {
  return (
    <div className={styles.container}>
      <label className={styles.label}>
        Tu sugerencia
      </label>

      <textarea
        placeholder="Escribe aqui"
        className={styles.textarea}
      />

      <button className={styles.boton}>
        Enviar
      </button>
    </div>
  );
}