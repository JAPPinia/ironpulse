"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Clase } from "@/types/clase";

const PAGE_SIZE = 10;

export default function AdminClasesPage() {
  const [clases, setClases] = useState<Clase[]>([]);
  const [page, setPage] = useState(1);
  const [fechaFiltro, setFechaFiltro] = useState<string>("");


    useEffect(() => {
      const url = fechaFiltro
        ? `/api/clases?fecha=${fechaFiltro}`
        : `/api/clases`;

      fetch(url)
        .then(res => res.json())
        .then(data => {
          const lista = Array.isArray(data) ? data : data.content ?? [];
          setClases(lista);
        });
    }, [fechaFiltro]);

  useEffect(() => {
    setPage(1);
  }, [fechaFiltro]);



  const totalPages = Math.ceil(clases.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const clasesPaginadas = clases.slice(start, end);

  const eliminarClase = async (id: string) => {
    if (!confirm("¿Seguro que quieres eliminar esta clase?")) return;

    await fetch(`/api/clases/${id}`, { method: "DELETE" });

    // recargar página actual
    setClases(prev => prev.filter(c => c.id !== id));
  };

  return (
    <div>
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Clases</h1>

        <Link
          href="/admin/clases/crear"
          className="bg-black text-white px-4 py-2 rounded"
        >
          + Nueva clase
        </Link>
      </div>

      
<div className="flex items-end gap-4 mb-6">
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

      {/* TABLA */}
      <table className="w-full border bg-white rounded">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="p-2 text-left">Nombre</th>
            <th className="p-2">Fecha</th>
            <th className="p-2">Horario</th>
            <th className="p-2">Reservas/Aforo</th>
            <th className="p-2">Activa</th>
            <th className="p-2">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {clasesPaginadas.map((clase) => (
            <tr key={clase.id} className="border-b">
              <td className="p-2">{clase.nombre}</td>
              <td className="p-2 text-center">{clase.fecha}</td>
              <td className="p-2 text-center">
                {clase.horaInicio} – {clase.horaFin}
              </td>
              <td className="p-2 text-center">
                  {clase.reservasNum}/{clase.aforo}
              </td>
              <td className="p-2 text-center">
                {clase.activa ? "✅" : "❌"}
              </td>
              <td className="p-2 text-center space-x-3">
                <Link
                  href={`/admin/clases/${clase.id}`}
                  className="text-blue-600 hover:underline"
                >
                  Editar
                </Link>

                <Link
                  href={`/admin/reservas?claseId=${clase.id}`}
                  className="text-green-600 hover:underline"
                >
                  Ver reservas
                </Link>

                <button
                  onClick={() => eliminarClase(clase.id)}
                  className="text-red-600 hover:underline"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

       {/* ✅ PAGINACIÓN */}
      <div className="flex justify-between items-center mt-6">
        <button
          onClick={() => setPage(p => Math.max(p - 1, 1))}
          disabled={page === 1}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          ← Anterior
        </button>

        <div className="flex gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`px-3 py-1 rounded ${
                p === page ? "bg-black text-white" : "border"
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        <button
          onClick={() => setPage(p => Math.min(p + 1, totalPages))}
          disabled={page === totalPages}
          className="px-3 py-1 border rounded disabled:opacity-50"
        >
          Siguiente →
        </button>
      </div>
    </div>
  );
}
``