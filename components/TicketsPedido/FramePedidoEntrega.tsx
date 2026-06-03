import { TarjetaPedidoEntrega } from "./TarjetaPedidoEntrega";
import type { DatosTicket } from "./types";
import styles from "./FramePedidoEntrega.module.css";

interface FramePedidoEntregaProps extends DatosTicket {
  onMarcarEntregado?: () => void;
}

export function FramePedidoEntrega(props: FramePedidoEntregaProps) {
  return (
    <section className={styles.frame}>
      <TarjetaPedidoEntrega {...props} />
    </section>
  );
}
