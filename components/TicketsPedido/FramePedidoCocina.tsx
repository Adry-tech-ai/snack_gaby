import { TarjetaPedidoCocina } from "./TarjetaPedidoCocina";
import type { DatosTicket } from "./types";
import styles from "./FramePedidoCocina.module.css";

interface FramePedidoCocinaProps extends DatosTicket {
  onCancelar?: () => void;
  onMarcarListo?: () => void;
}

export function FramePedidoCocina(props: FramePedidoCocinaProps) {
  return (
    <section className={styles.frame}>
      <TarjetaPedidoCocina {...props} />
    </section>
  );
}
