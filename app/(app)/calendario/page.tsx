"use client";

import "react-day-picker/dist/style.css";
import { DayPicker } from "react-day-picker";
import { useEffect, useState } from "react";
import { Clase } from "@/types/clase";

export default function CalendarioPage() {
  const today = new Date();

  const [selectedDay, setSelectedDay] = useState<Date | undefined>(today);
  const [clases, setClases] = useState<Clase[]>([]);
  const [loading, setLoading] = useState(false);

const formatDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const cargarClases = async () => {
  const fecha = formatDate(selectedDay!);
  const res = await fetch(`/api/calendario?fecha=${fecha}`);
  const data = await res.json();
  const lista = Array.isArray(data) ? data : data.content ?? [];
  setClases(lista);
};

  const reservarClase = async (claseId: number) => {
  const res = await fetch("/api/reservas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ claseId }),
  });

  if (!res.ok) {
    alert("Error al reservar la clase");
    return;
  }

  alert("Reserva realizada con éxito");
  cargarClases(); // 🔄 refrescar
};

const cancelarReserva = async (reservaId: number) => {
  if (!confirm("¿Quieres cancelar esta reserva?")) return;

  await fetch(`/api/reservas/gestionar/${reservaId}`, {
    method: "DELETE",
  });

  cargarClases(); // 🔄 refrescar
};

useEffect(() => {
  if (!selectedDay) return;

  setLoading(true);

  cargarClases().finally(() => setLoading(false));
}, [selectedDay]);



  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">

      {/* 📅 CALENDARIO */}
      <div>
        <h1 className="text-2xl font-bold mb-4">Reservar clase</h1>

        <DayPicker
          mode="single"
          selected={selectedDay}
          onSelect={setSelectedDay}

          fromDate={today}        // ✅ NO permite días pasados
          defaultMonth={today}   // ✅ Empieza en el mes actual
          disabled={{ before: today }} // ✅ Bloquea clics en días pasados
          showOutsideDays
        />
      </div>

      {/* ⏰ LISTADO DE CLASES */}
      <div>
        {loading && <p>Cargando clases…</p>}

        {!loading && clases.length === 0 && (
          <p>No hay clases para este día</p>
        )}

        <div className="space-y-4">
          {clases.map(clase => {
            const completa = clase.aforo - clase.reservaNum === 0;

            return (
              <div
                key={clase.id}
                className="flex items-center justify-between border p-4 rounded"
              >
                <div>
                  <p className="font-semibold">{clase.nombre}</p>
                  <p className="text-sm text-gray-600">
                    {clase.horaInicio} – {clase.horaFin}
                  </p>
                  <p className="text-sm">
                    Plazas disponibles: {clase.aforo - clase.reservasNum}
                  </p>
                </div>


             <button
                disabled={!clase.activa || completa}
                onClick={() => {
                  if (!clase.activa) return; // No hace nada si está inactiva

                  if (clase.reservada && clase.reservada > 0) {
                    cancelarReserva(clase.reservada);   // cancelar usando el id de la reserva
                  } else {
                    reservarClase(clase.id);            // reservar usando el id de la clase
                  }
                }}
                className={`
                  flex items-center justify-between border p-4 rounded

                  ${!clase.activa ? "bg-red-200 border-red-400" : ""}

                  ${clase.activa && clase.reservada > 0 ? "bg-yellow-200 border-yellow-400" : ""}

                  ${clase.activa && !clase.reservada && !completa ? "bg-black text-white hover:bg-gray-800" : ""}

                  ${completa && clase.activa && !clase.reservada ? "bg-gray-300 border-gray-400 cursor-not-allowed" : ""}
                `}
              >
                {!clase.activa
                  ? "Completa"
                  : clase.reservada > 0
                  ? "Reservada"
                  : completa
                  ? "Completa"
                  : "Reservar"}
              </button>



              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}