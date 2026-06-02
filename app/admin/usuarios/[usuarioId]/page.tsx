"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import UsuarioForm from "../UsuarioForm";
import { Usuario } from "@/types/usuario";

export default function EditarUsuarioPage() {
  const { usuarioId } = useParams<{ usuarioId: string }>();
  const router = useRouter();

  const [usuario, setUsuario] = useState<Usuario | null>(null);

  useEffect(() => {
    fetch(`/api/usuarios/${usuarioId}`)
      .then(res => res.json())
      .then(setUsuario);
  }, [usuarioId]);

  if (!usuario) return <p>Cargando…</p>;

  const guardar = async (data: Usuario) => {
    await fetch(`/api/usuarios/${usuarioId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    router.push("/admin/usuarios");
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold mb-6">Editar usuario</h1>

      <UsuarioForm
        initialData={usuario}
        onSubmit={guardar}
        submitLabel="Guardar cambios"
      />
    </div>
  );
}