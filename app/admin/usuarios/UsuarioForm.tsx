"use client";

import { useState, useEffect } from "react";
import { Usuario } from "@/types/usuario";

type Props = {
  initialData: Usuario;
  onSubmit: (usuario: Usuario) => Promise<void>;
  submitLabel: string;
  mode: "create" | "edit";   
};

export default function UsuarioForm({
  initialData,
  onSubmit,
  mode,
  submitLabel,
}: Props) {
  const [usuario, setUsuario] = useState<Usuario>(initialData);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setUsuario(initialData);
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSubmit(usuario);
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <div>
        <label className="block text-sm font-medium mb-1">Nombre</label>
        <input
          type="text"
          value={usuario.nombre}
          onChange={e => setUsuario({ ...usuario, nombre: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Email</label>
        <input
          type="email"
          value={usuario.email}
          onChange={e => setUsuario({ ...usuario, email: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Password</label>
        <input
          type="password"
          value={usuario.password}
          onChange={e => setUsuario({ ...usuario, password: e.target.value })}
          className="w-full border p-2 rounded"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Rol</label>
        <select
          value={usuario.role}
          onChange={e =>
            setUsuario({ ...usuario, role: e.target.value as Usuario["role"] })
          }
          className="w-full border p-2 rounded"
        >
          <option value="USER">Usuario</option>
          <option value="ADMIN">Administrador</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={usuario.activo}
          onChange={e => setUsuario({ ...usuario, activo: e.target.checked })}
        />
        <span>Usuario activo</span>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="bg-black text-white px-4 py-2 rounded disabled:opacity-50">
        {saving ? "Guardando…" : submitLabel}
      </button>
    </form>
  );
}