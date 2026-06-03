import styles from "./BotonTicket.module.css";

interface BotonTicketProps {
  variante: "verde" | "rojo";
  texto: string;
  icono: "check" | "x";
  anchoCompleto?: boolean;
  onClick?: () => void;
}

export function BotonTicket({
  variante,
  texto,
  icono,
  anchoCompleto = false,
  onClick,
}: BotonTicketProps) {
  return (
    <button
      type="button"
      className={[
        styles.boton,
        styles[variante],
        anchoCompleto ? styles.anchoCompleto : "",
      ].join(" ")}
      onClick={onClick}
    >
      <span className={styles.icono} aria-hidden="true">
        {icono === "check" ? "✓" : "×"}
      </span>

      <span className={styles.texto}>{texto}</span>
    </button>
  );
}
