"use client"
import Boton from "@/components/reserva/Boton"
import { redirect } from "next/navigation"
import Image  from "next/image"
import styles from "@/components/reserva/ArticuloHistorial.module.css"
import DetalleRetiro from "@/components/reserva/DetalleRetiro"
import Encabezado from "@/components/encabezadoCliente/Encabezado"
import Link from "next/link"

type Props = {
  fecha: string;
  numPedido: string;
  detalle: string;
  total: string;
  estado: string;
}

const ArticuloHistorial = ({ fecha, numPedido, detalle, total, estado }:Props ) => {
  async function volverPedir() {
    redirect("datosRetiro")
  }
  return (
    <div className={styles.mainContainer}>
        <div className={styles.topContainer}>
          <div className={styles.fechaContainer}>
              <span>{fecha}</span>
              <span>Pedido #{numPedido}</span>
          </div>
          <span className={styles.textoEstado}>{estado}</span>
        </div>
        <div className={styles.detalleContainer}>
          <p>{detalle}</p>
        </div>
        <div className={styles.botContainer}>
          <div className={styles.totalContainer}>
              <span>Total</span>
              <span>Bs. {total}</span>
          </div>
          <button onClick={volverPedir}>Volver a Pedir</button>
        </div>
    </div>
  )
}

export default ArticuloHistorial