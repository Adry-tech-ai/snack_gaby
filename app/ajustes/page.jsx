import Header from "@/components/Header/Header";
import QRCard from "@/components/QRCard/QRCard";
import UploadButton from "@/components/UploadButton/UploadButton";
import BottomNav from "@/components/BottomNav/BottomNav";

import "./ajustes.css";

export default function Ajustes() {
  return (
    <div className="container">

      <Header />

      <section className="contenido">
        <h1>Configuración QR</h1>

        <p>
          Gestiona el código QR para el menú digital de tu restaurante.
        </p>

        <QRCard />

        <UploadButton />
      </section>

      <BottomNav />

    </div>
  );
}