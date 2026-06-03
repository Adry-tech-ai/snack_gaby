
import { EncabezadoPedido } from "./EncabezadoPedido";
import { ItemPedido } from "./ItemPedido";
import { ResumenPedido } from "./ResumenPedido";
import styles from "./CarritoPedido.module.css";

export interface ProductoPedido {
  id: string | number;
  nombre: string;
  detalle: string;
  precio: string | number;
  cantidad: number;
  imagen: string;
}

interface CarritoPedidoProps {
  productos: ProductoPedido[];
  total: string | number;
  onRestarProducto?: (id: string | number) => void;
  onSumarProducto?: (id: string | number) => void;
  onCancelar?: () => void;
  onVerResumen?: () => void;
  onConfirmarOrden?: () => void;
}

export function CarritoPedido({
  productos,
  total,
  onRestarProducto,
  onSumarProducto,
  onCancelar,
  onVerResumen,
  onConfirmarOrden,
}: CarritoPedidoProps) {
  return (
    <aside className={styles.carrito}>
      <EncabezadoPedido cantidadItems={productos.length} />

      <div className={styles.lista}>
        {productos.map((producto) => (
          <ItemPedido
            key={producto.id}
            nombre={producto.nombre}
            detalle={producto.detalle}
            precio={producto.precio}
            cantidad={producto.cantidad}
            imagen={producto.imagen}
            onRestar={() => onRestarProducto?.(producto.id)}
            onSumar={() => onSumarProducto?.(producto.id)}
          />
        ))}
      </div>

      <ResumenPedido
        total={total}
        onCancelar={onCancelar}
        onVerResumen={onVerResumen}
        onConfirmarOrden={onConfirmarOrden}
      />
    </aside>
  );
}
