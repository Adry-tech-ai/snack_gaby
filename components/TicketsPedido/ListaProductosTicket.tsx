import type { ProductoTicket } from "./types";
import styles from "./ListaProductosTicket.module.css";

interface ListaProductosTicketProps {
  productos: ProductoTicket[];
}

export function ListaProductosTicket({ productos }: ListaProductosTicketProps) {
  return (
    <div className={styles.lista}>
      {productos.map((producto) => (
        <article key={producto.id} className={styles.producto}>
          <span className={styles.cantidad}>{producto.cantidad}x</span>

          <div className={styles.info}>
            <h3 className={styles.nombre}>{producto.nombre}</h3>

            {producto.detalle && (
              <p className={styles.detalle}>{producto.detalle}</p>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
