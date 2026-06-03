import { EncabezadoTicket } from "./EncabezadoTicket";
import { ListaProductosTicket } from "./ListaProductosTicket";
import { BotonTicket } from "./BotonTicket";
import type { DatosTicket } from "./types";
import styles from "./TarjetaPedidoEntrega.module.css";

interface TarjetaPedidoEntregaProps extends DatosTicket {
  onMarcarEntregado?: () => void;
}

export function TarjetaPedidoEntrega({
  cliente,
  orden,
  hora,
  productos,
  onMarcarEntregado,
}: TarjetaPedidoEntregaProps) {
  return (
    <article className={styles.tarjeta}>
      <div className={styles.contenido}>
        <EncabezadoTicket cliente={cliente} orden={orden} hora={hora} />

        <ListaProductosTicket productos={productos} />

        <div className={styles.acciones}>
          <BotonTicket
            variante="verde"
            icono="check"
            texto="Marcar como entregado"
            anchoCompleto
            onClick={onMarcarEntregado}
          />
        </div>
      </div>
    </article>
  );
}
