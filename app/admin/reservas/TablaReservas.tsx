"use client";

import { Reserva } from "@/types/reserva";
import { useEffect, useState } from "react";

const PAGE_SIZE = 10;

type Props = {
  reservas: Reserva[];
  onDelete: (id: string) => void;
};

export default function TablaReservas({ reservas, onDelete }: Props) {
  const [page, setPage] = useState(1);

  const totalPages = Math.ceil(reservas.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const reservasPaginadas = reservas.slice(start, end);

  return (
    <div>
      <table className="w-full border bg-white rounded">
      <thead>
         <tr className="border-b bg-gray-50">
          <th className="p-2 text-left">Nombre</th>
          <th className="border p-2">Clase</th>
          <th className="border p-2">Fecha</th>
          <th className="border p-2">Horario</th>
          <th className="border p-2">Fecha Reserva</th>
          <th className="border p-2">Acciones</th>
        </tr>
      </thead>

      <tbody>
        {reservasPaginadas.map((r) => (
            <tr key={r.id} className="border-b">
            <td className="p-2">{r.nombreUsuario}</td>
            <td className="border p-2">{r.nombreClase}</td>
            <td className="p-2 text-center">{r.fecha}</td>
            <td className="border p-2 text-center">
              {r.horaInicio} – {r.horaFin}
            </td>
            <td className="p-2 text-center">{r.fechaReserva}</td>
            <td className="border p-2">
              <button
                onClick={() => onDelete(r.id)}
                className="text-blue-600 hover:underline"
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
