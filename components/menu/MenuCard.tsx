import styles from "./MenuCard.module.css";

interface MenuCardProps {
  nombre: string;
  precio: number;
  imagen: string;
}

export default function MenuCard({
  nombre,
  precio,
  imagen,
}: MenuCardProps) {
  return (
    <div className={styles.card}>
      <h2 className={styles.titulo}>{nombre}</h2>

      <img
        src={imagen}
        alt={nombre}
        className={styles.imagen}
      />

      <div className={styles.precio}>
        <span>Bs</span>
        <strong>{precio}</strong>
      </div>

      <button className={styles.carrito}>
        🛒
      </button>
    </div>
  );
}