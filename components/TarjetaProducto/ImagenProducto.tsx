import Image from "next/image";
import styles from "./ImagenProducto.module.css";

interface ImagenProductoProps {
  src: string;
  alt: string;
}

export function ImagenProducto({ src, alt }: ImagenProductoProps) {
  return (
    <div className={styles.contenedorImagen}>
      <Image
        src={src}
        alt={alt}
        width={260}
        height={215}
        className={styles.imagen}
        priority
      />
    </div>
  );
}