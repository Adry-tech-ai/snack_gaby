import styles from "./AccionProducto.module.css";

interface AccionProductoProps {
  texto: string;
  onClick?: () => void;
}

export function AccionProducto({ texto, onClick }: AccionProductoProps) {
  return (
    <button className={styles.boton} onClick={onClick}>
      {texto}
    </button>
  );
}