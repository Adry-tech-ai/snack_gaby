import styles from "./ResumenPedido.module.css";

interface ResumenPedidoProps {
  total: string | number;
  onCancelar?: () => void;
  onVerResumen?: () => void;
  onConfirmarOrden?: () => void;
}

export function ResumenPedido({
  total,
  onCancelar,
  onVerResumen,
  onConfirmarOrden,
}: ResumenPedidoProps) {
  return (
    <footer className={styles.resumen}>
      <div className={styles.accionesSecundarias}>
        <button
          type="button"
          className={`${styles.botonSecundario} ${styles.cancelar}`}
          onClick={onCancelar}
        >
          Cancelar
        </button>

        <button
          type="button"
          className={`${styles.botonSecundario} ${styles.verResumen}`}
          onClick={onVerResumen}
        >
          ver resumen
        </button>
      </div>

      <div className={styles.total}>
        <span>Total</span>
        <strong>Bs. {total}</strong>
      </div>

      <button
        type="button"
        className={styles.botonConfirmar}
        onClick={onConfirmarOrden}
      >
        Confirmar orden
      </button>
    </footer>
  );
}
