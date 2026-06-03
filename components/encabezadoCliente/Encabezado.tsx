import styles from "@/components/encabezadoCliente/Encabezado.module.css"
import Link from "next/link"
import Image from "next/image";
type Props = {
  text: string;
};

const Encabezado = ({ text }: Props) => {
  const logoEncabezado = "logo.svg"
    return (
    <div className={styles.encabezadoContainer}>
        <Link href="/home" className={styles.logoContainer}>
            <Image src={logoEncabezado} alt="logo" width={40} height={40}/>
        </Link>
        <h1 className={styles.textoTitulo}>{text}</h1>
    </div>
  );
};

export default Encabezado;