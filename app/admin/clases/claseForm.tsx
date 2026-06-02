"use client";

import { useState } from "react";
import { Clase } from "@/types/clase";

const hoy = new Date().toISOString().split("T")[0];


type Props = {
  initialData: Clase;
  onSubmit: (clase: Clase) => Promise<void>;
  submitLabel: string;
  mode: "create" | "edit";   
  showFechaFin?: boolean;
  disablePastDates?: boolean;
};

export default function ClaseForm({
  initialData,
  onSubmit,
  submitLabel,
  mode,
  showFechaFin,
  disablePastDates,
}: Props) {

  const [clase, setClase] = useState<Clase>(initialData);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await onSubmit(clase);
    setSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      
      <input
        type="text"
        value={clase.nombre}
        onChange={e => setClase({ ...clase, nombre: e.target.value })}
        className="w-full border p-2 rounded"
        placeholder="Nombre"
        required
      />

  {mode === "create" && ( 
    <div>        
     <div>
      <label className="block text-sm font-medium mb-1">
        Fecha de inicio
      </label>
        <input
          type="date"
          value={clase.fecha}
          min={disablePastDates ? hoy : undefined}
          onChange={e => {
            const nuevaFecha = e.target.value;
            setClase({
              ...clase,
              fecha: nuevaFecha,
              fechaFin: showFechaFin ? nuevaFecha : clase.fechaFin,
            });
          }}
          className="w-full border p-2 rounded"
          required
        />
        <p className="text-xs text-gray-500 mt-1">
              Día en el que comienza la clase (hoy o una fecha futura).
        </p>
      </div>
         
      <div className="flex gap-8">
        <div>
          <label className="block text-sm font-medium mb-1">
          Hora de inicio
        </label>
        <input
          type="time"
          value={clase.horaInicio}
          onChange={e =>
            setClase({ ...clase, horaInicio: e.target.value })
          }
          className="w-full border p-2 rounded"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-1">
          Hora de fin
        </label>
            <input
              type="time"
              value={clase.horaFin}
              onChange={e =>
                setClase({ ...clase, horaFin: e.target.value })
              }
              className="w-full border p-2 rounded"
              required
            />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">
          Fecha de fin
        </label>

        <input
          type="date"
          value={clase.fechaFin ?? hoy}
          min={clase.fecha}
          onChange={e =>
            setClase({
              ...clase,
              fechaFin: e.target.value || null,
            })
          }
          className="w-full border p-2 rounded"
        />

        <p className="text-xs text-gray-500 mt-1">
          Último día en el que se repetirá la clase.
        </p>
      </div>
  </div>
        )}

      <div>
        <label className="block text-sm font-medium mb-1">
          Aforo
        </label>
        <input
          type="number"
          min={1}
          value={clase.aforo}
          onChange={e =>
            setClase({
              ...clase,
              aforo: Number(e.target.value),
            })
          }
          className="w-full border p-2 rounded"
          required
            />
      </div>

    {mode === "edit" && (
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={clase.activa}
          onChange={e =>
            setClase({ ...clase, activa: e.target.checked })
          }
        />
        Clase activa
      </label>
    )}

      <button
        type="submit"
        disabled={saving}
        className="bg-black text-white px-4 py-2 rounded disabled:opacity-50">
        {saving ? "Guardando…" : submitLabel}
      </button>
    </form>
  );
}

