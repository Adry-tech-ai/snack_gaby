"use client"
import Boton from "@/components/reserva/Boton"
import { redirect } from "next/navigation"
import Image  from "next/image"
import styles from "@/components/reserva/ConfirmarEntrega.module.css"
import Link from "next/link"
import Encabezado from "@/components/encabezadoCliente/Encabezado"

const ConfirmarEntrega = () => {
  async function dejarCalificacion() {
    redirect("dejarCalificacion")
  }
  const check = "/checkIcon.svg"
  return (
    <div>
      <div>
        <Encabezado text="PEDIDO" />
      </div>
      <div className={styles.mainContainer}>
        <div className={styles.checkContainer}>
          <Image src={check} alt="Imagen Check" width={75} height={75}/>
          <span className={styles.textoExito}>¡Recogido con éxito!</span>
          <span className={styles.textoGracias}>¡GRACIAS POR TU COMPRA!</span>
        </div>
        <div className={styles.reseñaContainer}>
          <span className={styles.preguntaContainer}>¿Cómo estuvo tu experiencia?</span>
          <p className={styles.descripcionContainer}>Tu opinión nos ayuda a mejorar y seguir ofreciento el mejor sabor.</p>
          <Boton text="Dejar Calificación" onClick={dejarCalificacion}/>
        </div>
        <Link href="/home" className={styles.volverContainer}>Volver al Inicio</Link>
      </div>
    </div>
  )
}

export default ConfirmarEntrega