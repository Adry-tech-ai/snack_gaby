import styles from "./EncabezadoPedido.module.css";

interface EncabezadoPedidoProps {
  cantidadItems: number;
}

export function EncabezadoPedido({ cantidadItems }: EncabezadoPedidoProps) {
  return (
    <header className={styles.encabezado}>
      <h2 className={styles.titulo}>Current Order</h2>

      <span className={styles.contador}>
        {cantidadItems} Items
      </span>
    </header>
  );
}
