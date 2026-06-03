import styles from "./EncabezadoTicket.module.css";

interface EncabezadoTicketProps {
  cliente: string;
  orden: string;
  hora: string;
}

export function EncabezadoTicket({ cliente, orden, hora }: EncabezadoTicketProps) {
  return (
    <header className={styles.encabezado}>
      <div className={styles.textos}>
        <h2 className={styles.cliente}>{cliente}</h2>
        <p className={styles.orden}>Orden #{orden}</p>
      </div>

      <time className={styles.hora}>{hora}</time>
    </header>
  );
}
