import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {

     // ✅ 1. Obtener sesión
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.id) {
    return NextResponse.json(
      { error: "No autenticado" },
      { status: 401 }
    );
  }

  // ✅ 2. Usuario desde la sesión
  const usuarioId = session.user.id;

  // ✅ 3. Leer fecha de la query
  const { searchParams } = new URL(req.url);
  const fecha = searchParams.get("fecha");

  if (!fecha) {
    return NextResponse.json(
      { error: "Fecha requerida" },
      { status: 400 }
    );
  }

  // ✅ 4. Llamar al backend real
  const res = await fetch(
    `${process.env.API_URL}/clases/reserva?fecha=${fecha}&usuarioId=${usuarioId}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    return NextResponse.json(
      { error: "Error obteniendo reservas" },
      { status: res.status }
    );
  }

  const data = await res.json();
  return NextResponse.json(data);
}

