import styles from "./InformacionProducto.module.css";

interface InformacionProductoProps {
  titulo: string;
  descripcion: string;
  moneda: string;
  precio: string | number;
}

export function InformacionProducto({
  titulo,
  descripcion,
  moneda,
  precio,
}: InformacionProductoProps) {
  return (
    <div className={styles.informacion}>
      <h2 className={styles.titulo}>{titulo}</h2>

      <p className={styles.descripcion}>{descripcion}</p>

      <p className={styles.precio}>
        {moneda}. {precio}
      </p>
    </div>
  );
}