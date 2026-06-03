import styles from "@/components/reserva/DetalleRetiro.module.css"
import Image from "next/image";

type Props = {
    icono:string;
    titulo: string;
    descripcion: string;
};

const DetalleRetiro = ({ icono, titulo, descripcion}: Props) => {
  return (
    <div className={styles.detalleContainer}>
        <Image src={icono} alt="icono" width={15} height={22}/>
        <div className={styles.textoContainer}>
            <h2 className={styles.textoTitulo}>{titulo}</h2>
            <span className={styles.textoDescripcion}>{descripcion}</span>
        </div>
    </div>
  );
};

export default DetalleRetiro;