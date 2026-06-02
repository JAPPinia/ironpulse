"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import TablaReservas from "./TablaReservas";
import { Reserva } from "@/types/reserva";
import { Usuario } from "@/app/types/usuario";

export default function ReservasPage() {
  const searchParams = useSearchParams();
  const claseId = searchParams.get("claseId");

  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [loading, setLoading] = useState(true);
  const [fechaFiltro, setFechaFiltro] = useState<string>("");

  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState<number>();

  // 🔹 Cargar usuarios
  const cargarUsuarios = async () => {
    const res = await fetch("/api/usuarios", { cache: "no-store" });
    const data = await res.json();
    setUsuarios(Array.isArray(data) ? data : []);
  };

  // 🔹 Cargar reservas
  useEffect(() => {
    const cargar = async () => {
      if (!claseId) {
        await cargarUsuarios();
      }

      setLoading(true);

      let url = fechaFiltro
        ? `/api/reservas?usuarioId=${usuarioSeleccionado}&fecha=${fechaFiltro}`
        : `/api/reservas?usuarioId=${usuarioSeleccionado}`;

      // Si viene claseId → ignorar filtros y usar API específica
      if (claseId) {
        url = `/api/reservas/${claseId}`;
      }

      const res = await fetch(url, { cache: "no-store" });
      const data = await res.json();

      setReservas(Array.isArray(data) ? data : []);
      setLoading(false);
    };

    cargar();
  }, [claseId, fechaFiltro, usuarioSeleccionado]);

  const eliminarReserva = async (id: string) => {
    if (!confirm("¿Seguro que quieres eliminar esta reserva?")) return;

    await fetch(`/api/reservas/gestionar/${id}`, { method: "DELETE" });

    setReservas(prev => prev.filter(r => r.id !== id));
  };

  if (loading) return <p>Cargando reservas…</p>;

  return (
    <div>
      <div className="flex items-end gap-4 mb-6">
        <h1 className="text-2xl font-bold">Reservas</h1>
      </div>

      {!claseId && (
        <div className="flex items-end gap-4 mb-6">
          {/* 🔹 Filtro por fecha */}
          <div>
            <label className="block text-sm font-medium mb-1">
              Filtrar por fecha
            </label>
            <input
              type="date"
              value={fechaFiltro}
              onChange={e => setFechaFiltro(e.target.value)}
              className="border p-2 rounded"
            />
          </div>

          {fechaFiltro && (
            <button
              onClick={() => setFechaFiltro("")}
              className="text-sm text-blue-600 hover:underline"
            >
              Limpiar filtro
            </button>
          )}
        </div>
      )}
      {/* 🔹 Selector de usuario SOLO si no viene claseId */}
      {!claseId && (
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">
            Filtrar por usuario
          </label>

          <select
            value={usuarioSeleccionado}
            onChange={(e) => setUsuarioSeleccionado(e.target.value)}
            className="border p-2 rounded w-full"
          >
            <option value="">Todos</option>

            {usuarios.map((u) => (
              <option key={u.id} value={u.id}>
                {u.nombre} ({u.email})
              </option>
            ))}
          </select>
        </div>
      )}

      <TablaReservas reservas={reservas} onDelete={eliminarReserva} />
    </div>
  );
}
