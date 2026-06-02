"use client";

import { useRouter } from "next/navigation";
import { Clase } from "@/types/clase";
import ClaseForm from "../claseForm";

const hoy = new Date().toISOString().split("T")[0];

const CLASE_VACIA: Clase = {
  id: "",
  nombre: "",
  fecha: hoy,   
  fechaFin: hoy, 
  horaInicio: "",
  horaFin: "",
  aforo: 1
};

export default function NuevaClasePage() {
  const router = useRouter();

  const crearClase = async (data: Clase) => {
    await fetch("/api/clases", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    router.push("/admin/clases");
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold mb-6">Nueva clase</h1>

         <ClaseForm
            initialData={CLASE_VACIA}
            onSubmit={crearClase}
            submitLabel="Crear clase"
            disablePastDates
            mode="create"  
          />

    </div>
  );
}