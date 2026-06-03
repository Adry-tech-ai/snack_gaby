import MenuCard from "@/components/menu/MenuCard";

export default function Page() {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        flexWrap: "wrap",
      }}
    >
      <MenuCard
        nombre="Hamburguesa con queso"
        precio={30}
        imagen="/hamburguesa.png"
      />
    </div>
  );
}