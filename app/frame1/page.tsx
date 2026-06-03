import LocalInfo from "@/components/ubicacion/LocalInfo";
import HorarioCard from "@/components/ubicacion/HorarioCard";

export default function Page() {
  return (
    <main
      style={{
        maxWidth: "400px",
        margin: "0 auto",
        padding: "10px",
      }}
    >
      <LocalInfo
        imagenLocal="/local.jpg"
        imagenMapa="/mapa.jpg"
      />

      <HorarioCard
        sucursal="🏫 San Antonio"
        estado="Abierto"
        horario="10:00 a 21:30"
      />
    </main>
  );
}