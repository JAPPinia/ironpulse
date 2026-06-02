import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";


export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  // Leer parámetro opcional
  const fecha = searchParams.get("fecha");
  const usuarioId = searchParams.get("usuarioId");

  // Fecha de hoy en formato YYYY-MM-DD
  const hoy = new Date().toISOString().split("T")[0];

  // Construir URL según si viene fecha o no
  let url = fecha
    ? `${process.env.API_URL}/reservas?fecha=${fecha}`
    : `${process.env.API_URL}/reservas?fechaDesde=${hoy}`;

 if (usuarioId && !isNaN(Number(usuarioId))) {
    url += `&usuarioId=${usuarioId}`;
  }

  console.log("📅 Cargando reservas desde:", url);

  const res = await fetch(url, { cache: "no-store" });
  const data = await res.json();

  return NextResponse.json(data);
}

export async function POST(req: Request) {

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

  let body = await req.json();
  body = {...body, usuarioId: usuarioId}

  await fetch(`${process.env.API_URL}/reservas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return NextResponse.json({ ok: true });
}