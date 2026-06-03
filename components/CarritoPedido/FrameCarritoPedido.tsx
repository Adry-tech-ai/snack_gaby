"use client";

import { CarritoPedido } from "@/components/CarritoPedido/CarritoPedido";
import styles from "./FrameCarritoPedido.module.css";
const productos = [
  {
    id: 1,
    nombre: "Classic Burger",
    detalle: "No Onions",
    precio: "8.50",
    cantidad: 3,
    imagen: "/cajero/burger_icon.svg",
  },
  {
    id: 2,
    nombre: "Classic Burger",
    detalle: "No Onions",
    precio: "8.50",
    cantidad: 3,
    imagen: "/cajero/burger_icon.svg",
  },
  {
    id: 3,
    nombre: "Classic Burger",
    detalle: "No Onions",
    precio: "8.50",
    cantidad: 3,
    imagen: "/cajero/burger_icon.svg",
  },
];

export function FrameCarritoPedido() {
  return (
    <div className={styles["frame-carrito-pedido"]}>
      <CarritoPedido
        productos={productos}
        total="15.66"
        onRestarProducto={(id) => console.log("Restar", id)}
        onSumarProducto={(id) => console.log("Sumar", id)}
        onCancelar={() => console.log("Cancelar")}
        onVerResumen={() => console.log("Ver resumen")}
        onConfirmarOrden={() => console.log("Confirmar orden")}
      />
    </div>
  );
}