import { FrameCarritoPedido } from '@/components/CarritoPedido/FrameCarritoPedido';
import FrameProductos from '@/components/TarjetaProducto/FrameProductos';
import { FramePedidoCocina } from '@/components/TicketsPedido/FramePedidoCocina';
import { FramePedidoEntrega } from '@/components/TicketsPedido/FramePedidoEntrega';

const productos = [
  {
    id: 1,
    cantidad: 2,
    nombre: "Midnight Burger",
    detalle: "No cebolla, Queso extra",
  },
  {
    id: 2,
    cantidad: 1,
    nombre: "Papas fritas medianas",
  },
];

export default function page() {
  return (
    <div>
      <FrameProductos/>
      <FrameCarritoPedido/>
      <FramePedidoCocina
        cliente="Nombre Apellido"
        orden="1042"
        hora="12:40 PM"
        productos={productos}
      />

      <FramePedidoEntrega
        cliente="Nombre Apellido"
        orden="1042"
        hora="12:40 PM"
        productos={productos}
      />
    </div>
  )
}
