// Tiene que representar al DTO EmpleadoCreateUpdate para crear y actualizar del backend de C#
export interface EmpleadoCreateUpdate {
  idArea: number;
  nombEmpl: string;
  apeEmpl: string;
  emaiEmpl: string;
  suelEmpl: number;
  fechIngr: string; // ISO string
}