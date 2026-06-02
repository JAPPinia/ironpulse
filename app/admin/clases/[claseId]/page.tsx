"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Clase } from "@/types/clase";
import ClaseForm from "../claseForm";

export default function EditarClasePage() {
  const { claseId } = useParams<{ claseId: string }>();
  const router = useRouter();

  const [clase, setClase] = useState<Clase | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/clases/${claseId}`, { cache: "no-store" })
      .then(res => res.json())
      .then(data => {
        setClase(data);
        setLoading(false);
      });
  }, [claseId]);

  if (loading) return <p>Cargando clase…</p>;
  if (!clase) return <p>No se pudo cargar la clase</p>;

  const guardarCambios = async (data: Clase) => {
    await fetch(`/api/clases/${claseId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    router.push("/admin/clases");
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold mb-6">Editar clase</h1>

      <ClaseForm
        initialData={clase}
        onSubmit={guardarCambios}
        submitLabel="Guardar cambios"
        mode="edit"
      />
    </div>
  );
}