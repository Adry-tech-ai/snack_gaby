"use client"
import { useState } from "react";
import styles from "@/components/reserva/CategoriaReseña.module.css"
import Image from "next/image";

type Props = {
    titulo: string;
};
    
const CategoriaReseña = ({ titulo }: Props) => {
    const [calificacion, setCalificacion] = useState(0);
    return (
    <div className={styles.categoriaContainer}>
        <span className={styles.tituloContainer}>{titulo}</span>
        <div className={styles.estrellasContainer}>
            {[1, 2, 3, 4, 5].map((estrella) => (
            <Image
                key={estrella}
                src={
                estrella <= calificacion
                    ? "/estrellaLlena.svg"
                    : "/estrellaVacia.svg"
                }
                alt={`Estrella ${estrella}`}
                width={20}
                height={20}
                onClick={() => setCalificacion(estrella)}
                style={{ cursor: "pointer" }}
            />
            ))}
        </div>
    </div>
    );
};

export default CategoriaReseña;