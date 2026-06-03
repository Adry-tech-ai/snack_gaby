import { ImagenProducto } from "./ImagenProducto";
import { InformacionProducto } from "./InformacionProducto";
import { AccionProducto } from "./AccionProducto";
import styles from "./TarjetaProducto.module.css";

interface TarjetaProductoProps {
  imagen: string;
  titulo: string;
  descripcion: string;
  moneda: string;
  precio: string | number;
  textoBoton: string;
  onAgregarPedido?: () => void;
}

export function TarjetaProducto({
  imagen,
  titulo,
  descripcion,
  moneda,
  precio,
  textoBoton,
  onAgregarPedido,
}: TarjetaProductoProps) {
  return (
    <div className={styles.tarjeta}>
      <ImagenProducto src={imagen} alt={titulo} />

      <div className={styles.cuerpo}>
        <InformacionProducto
          titulo={titulo}
          descripcion={descripcion}
          moneda={moneda}
          precio={precio}
        />

        <AccionProducto texto={textoBoton} onClick={onAgregarPedido} />
      </div>
    </div>
  );
}