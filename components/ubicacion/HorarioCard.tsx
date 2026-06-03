import styles from "./HorarioCard.module.css";

interface HorarioCardProps {
  sucursal: string;
  estado: string;
  horario: string;
}

export default function HorarioCard({
  sucursal,
  estado,
  horario,
}: HorarioCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.left}>
        <h3>{sucursal}</h3>

        <button className={styles.boton}>
          {estado}
        </button>
      </div>

      <div className={styles.right}>
        <p>De lunes a domingo de</p>
        <span>{horario}</span>
      </div>
    </div>
  );
}