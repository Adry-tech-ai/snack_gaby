import { EncabezadoTicket } from "./EncabezadoTicket";
import { ListaProductosTicket } from "./ListaProductosTicket";
import { BotonTicket } from "./BotonTicket";
import type { DatosTicket } from "./types";
import styles from "./TarjetaPedidoCocina.module.css";

interface TarjetaPedidoCocinaProps extends DatosTicket {
  onCancelar?: () => void;
  onMarcarListo?: () => void;
}

export function TarjetaPedidoCocina({
  cliente,
  orden,
  hora,
  productos,
  onCancelar,
  onMarcarListo,
}: TarjetaPedidoCocinaProps) {
  return (
    <article className={styles.tarjeta}>
      <div className={styles.contenido}>
        <EncabezadoTicket cliente={cliente} orden={orden} hora={hora} />

        <ListaProductosTicket productos={productos} />

        <div className={styles.acciones}>
          <BotonTicket
            variante="rojo"
            icono="x"
            texto="Cancelar"
            onClick={onCancelar}
          />

          <BotonTicket
            variante="verde"
            icono="check"
            texto="Marcar como listo"
            onClick={onMarcarListo}
          />
        </div>
      </div>
    </article>
  );
}
