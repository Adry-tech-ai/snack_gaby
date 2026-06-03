import styles from "./LocalInfo.module.css";

interface LocalInfoProps {
  imagenLocal: string;
  imagenMapa: string;
}

export default function LocalInfo({
  imagenLocal,
  imagenMapa,
}: LocalInfoProps) {
  return (
    <section className={styles.container}>
      <img
        src={imagenLocal}
        alt="Snack Gaby"
        className={styles.imagen}
      />

      <img
        src={imagenMapa}
        alt="Ubicación"
        className={styles.imagen}
      />
    </section>
  );
}