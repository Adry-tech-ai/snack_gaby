export interface ProductoTicket {
  id: string | number;
  cantidad: number;
  nombre: string;
  detalle?: string;
}

export interface DatosTicket {
  cliente: string;
  orden: string;
  hora: string;
  productos: ProductoTicket[];
}
