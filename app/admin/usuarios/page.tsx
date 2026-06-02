"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Usuario } from "@/types/usuario";

const PAGE_SIZE = 10;

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetch("/api/usuarios")
      .then(res => res.json())
      .then(data => {
        // ✅ Soporta array directo o respuesta paginada
        const lista = Array.isArray(data) ? data : data.content ?? [];
        setUsuarios(lista);
      });
  }, []);

  const totalPages = Math.ceil(usuarios.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const usuariosPaginados = usuarios.slice(start, end);

  return (
    <div>
      <div className="flex justify-between mb-6">
        <h1 className="text-2xl font-bold">Usuarios</h1>

        <Link
          href="/admin/usuarios/crear"
          className="bg-black text-white px-4 py-2 rounded"
        >
          + Nuevo usuario
        </Link>
      </div>

      <table className="w-full border bg-white rounded">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="p-2 text-left">Nombre</th>
            <th className="p-2">Email</th>
            <th className="p-2">Rol</th>
            <th className="p-2">Activo</th>
            <th className="p-2">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {usuariosPaginados.map(u => (
            <tr key={u.id} className="border-b">
              <td className="p-2">{u.nombre}</td>
              <td className="p-2">{u.email}</td>
              <td className="p-2 text-center">{u.role}</td>
              <td className="p-2 text-center">
                {u.activo ? "✅" : "❌"}
              </td>
              <td className="p-2 text-center">
                <Link
                  href={`/admin/usuarios/${u.id}`}
                  className="text-blue-600 hover:underline"
                >
                  Editar
                </Link>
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