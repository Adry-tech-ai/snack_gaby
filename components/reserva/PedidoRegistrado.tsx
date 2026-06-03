"use client"
import Boton from "@/components/reserva/Boton"
import { redirect } from "next/navigation"
import Image  from "next/image"
import styles from "@/components/reserva/PedidoRegistrado.module.css"
import Encabezado from "@/components/encabezadoCliente/Encabezado"

const PedidoRegistrado = () => {
  async function datosRetiro() {
    redirect("datosRetiro")
  }
  const check = "/checkIcon.svg"
  return (
    <div>
      <div className={styles.encabezadoContainer}>
        <Encabezado text="PEDIDO"/>
      </div>
      <div className={styles.mainContainer}>
        <div className={styles.checkContainer}>
          <Image src={check} alt="Imagen Check" width={75} height={75}/>
          <span className={styles.textoPedidoRegistrado}>PEDIDO REGISTRADO</span>
        </div>
        <Boton text="Ver Datos de Retiro" onClick={datosRetiro}/>
        <Boton text="Ver Datos de Regresar" onClick={datosRetiro}/>
      </div>
    </div>
  )
}

export default PedidoRegistrado