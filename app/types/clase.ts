export interface Clase {
  id: string;
  nombre: string;
  fecha: string;      // YYYY-MM-DD
  fechaFin?: string; 
  horaInicio: string; // HH:mm
  horaFin: string;    // HH:mm
  aforo: number;
  activa: boolean;
  reservada: boolean;
  reservasNum: number;
}