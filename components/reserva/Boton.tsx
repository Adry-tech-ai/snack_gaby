import styles from "@/components/reserva/Boton.module.css"

type Props = {
  text: string;
  onClick: () => void;
};

const Boton = ({ text, onClick}: Props) => {
  return (
    <button className={styles.authButton} onClick={onClick}>
      {text}
    </button>
  );
};

export default Boton;