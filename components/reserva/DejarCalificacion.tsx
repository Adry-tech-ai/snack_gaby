"use client"
import styles from "@/components/reserva/DejarCalificacion.module.css"
import Boton from "@/components/reserva/Boton"
import CategoriaReseña from "@/components/reserva/CategoriaReseña";
import Encabezado from "@/components/encabezadoCliente/Encabezado"
import { redirect } from "next/navigation"

const DejarCalificacion = () => {
    async function enviarReseña() {
        redirect("home")
    }
  return (
    <div>
        <div className={styles.encabezadoContainer}>
            <Encabezado text="CALIFÍCANOS"/>
        </div>
        <div className={styles.mainContainer}>
            <div className={styles.tituloContainer}>
                <h1 className={styles.textoTitulo}>¿Cómo fue tu experiencia?</h1>
                <span className={styles.textoDescripcion}>Tu opinión nos ayuda a mejorar</span>
            </div>
            <div className={styles.categoriasContainer}>
                <CategoriaReseña titulo="Atención"/>
                <CategoriaReseña titulo="Comida"/>
                <CategoriaReseña titulo="Ambiente"/>
                <CategoriaReseña titulo="Calidad/Precio"/>
                <CategoriaReseña titulo="En General"/>
            </div>
            <div className={styles.comentariosContainer}>
                <span className={styles.comentariosTitulo}>Comentarios Adicionales</span>
                <textarea className={styles.comentariosTexto} placeholder="Cuéntanos más..."/>
            </div>
            <Boton text="Enviar Reseña" onClick={enviarReseña}/>
        </div>
    </div>
  );
};

export default DejarCalificacion;