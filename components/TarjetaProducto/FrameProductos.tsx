import { TarjetaProducto } from './TarjetaProducto'
import styles from './Frame_Productos.module.css'


export default function FrameProductos() {
  return (
    <div className={styles['frame-productos']}>
        <TarjetaProducto
            imagen="/cajero/Burger.png"
            titulo="Producto de Ejemplo"
            descripcion="Descripción del producto de ejemplo"
            moneda="Bs"
            precio={19.99}
            textoBoton="Agregar producto"
        />
        <TarjetaProducto
            imagen="/cajero/Burger.png"
            titulo="Producto de Ejemplo"
            descripcion="Descripción del producto de ejemplo"
            moneda="Bs"
            precio={19.99}
            textoBoton="Agregar producto"
        />
        <TarjetaProducto
            imagen="/cajero/Burger.png"
            titulo="Producto de Ejemplo"
            descripcion="Descripción del producto de ejemplo"
            moneda="Bs"
            precio={19.99}
            textoBoton="Agregar producto"
        />
        <TarjetaProducto
            imagen="/cajero/Burger.png"
            titulo="Producto de Ejemplo"
            descripcion="Descripción del producto de ejemplo"
            moneda="Bs"
            precio={19.99}
            textoBoton="Agregar producto"
        />
    </div>
  )
}
