"use client";

import { useRouter } from "next/navigation";
import UsuarioForm from "../UsuarioForm";
import { Usuario } from "@/types/usuario";

const USUARIO_VACIO: Usuario = {
  id: "",
  nombre: "",
  email: "",
  role: "USER",
  activo: true,
};

export default function NuevoUsuarioPage() {
  const router = useRouter();

  const crearUsuario = async (data: Usuario) => {
    await fetch("/api/usuarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    router.push("/admin/usuarios");
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold mb-6">Nuevo usuario</h1>

      <UsuarioForm
        initialData={USUARIO_VACIO}
        onSubmit={crearUsuario}
        submitLabel="Crear usuario"
      />
    </div>
  );
}