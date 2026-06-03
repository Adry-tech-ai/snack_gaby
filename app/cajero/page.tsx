import { FrameCarritoPedido } from '@/components/CarritoPedido/FrameCarritoPedido';
import FrameProductos from '@/components/TarjetaProducto/FrameProductos';

export default function page() {
  return (
    <div>
      <FrameProductos/>
      <FrameCarritoPedido/>
    </div>
  )
}
