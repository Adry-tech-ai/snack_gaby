
import Image from "next/image";
import styles from "./ItemPedido.module.css";

interface ItemPedidoProps {
  nombre: string;
  detalle: string;
  precio: string | number;
  cantidad: number;
  imagen: string;
  onRestar?: () => void;
  onSumar?: () => void;
}

export function ItemPedido({
  nombre,
  detalle,
  precio,
  cantidad,
  imagen,
  onRestar,
  onSumar,
}: ItemPedidoProps) {
  return (
    <article className={styles.item}>
      <div className={styles.informacion}>
        <h3 className={styles.nombre}>{nombre}</h3>
        <p className={styles.detalle}>{detalle}</p>
        <p className={styles.precio}>Bs. {precio}</p>
      </div>

      <div className={styles.imagenContenedor}>
        <Image
          src={imagen}
          alt={nombre}
          width={36}
          height={36}
          className={styles.imagen}
        />
      </div>

      <div className={styles.controles}>
        <button
          type="button"
          className={styles.botonCantidad}
          onClick={onRestar}
          aria-label="Restar producto"
        >
          -
        </button>

        <span className={styles.cantidad}>{cantidad}</span>

        <button
          type="button"
          className={styles.botonCantidad}
          onClick={onSumar}
          aria-label="Sumar producto"
        >
          +
        </button>
      </div>
    </article>
  );
}
