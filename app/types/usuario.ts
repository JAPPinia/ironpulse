export type Usuario = {
  id: string;
  nombre: string;
  email: string;
  rol: "ADMIN" | "USER";
  activo: boolean;
};