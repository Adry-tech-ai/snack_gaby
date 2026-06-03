"use client"
import Image  from "next/image"
import styles from "@/components/reserva/DatosRetiro.module.css"
import DetalleRetiro from "@/components/reserva/DetalleRetiro"
import Encabezado from "@/components/encabezadoCliente/Encabezado"
import Link from "next/link"

const DatosRetiro = () => {
  const check = "/checkIcon.svg"
  return (
    <div>
      <div>
        <Encabezado text="PEDIDO"/>
      </div>
      <div className={styles.mainContainer}>
        <h1 className={styles.textoTitulo}>Datos De Retiro</h1>
        <div className={styles.detallesContainer}>
          <div className={styles.ubicacionContainer}>
            <Image src="/negocioIcon.svg" alt="Icono" width={24} height={24}/>
            <span className={styles.negocioNombre}>Snack Gaby</span>
            <Link href="/mapa" className={styles.textoMapa}>ver mapa</Link>
          </div>
          <DetalleRetiro icono="/personaIcon.svg" titulo="Retiro En Restaurante" descripcion="Busca tu pedido en 30 min"/>
          <DetalleRetiro icono="/telefonoIcon.svg" titulo="Te Contactaremos Al" descripcion="+591 XXXXXXXX"/>
        </div>
      </div>
    </div>
  )
}

export default DatosRetiro