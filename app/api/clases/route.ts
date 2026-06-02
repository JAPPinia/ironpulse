import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const fecha = searchParams.get("fecha");

  const url = fecha
    ? `${process.env.API_URL}/clases?fechaInicio=${encodeURIComponent(fecha)}`
    : `${process.env.API_URL}/clases`;

  const res = await fetch(url, {
    cache: "no-store", // ✅ MUY IMPORTANTE
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: "Error obteniendo clases" },
      { status: res.status }
    );
  }

  const data = await res.json();
  return NextResponse.json(data);
}

export async function POST(req: Request) {
 
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();

  await fetch(`${process.env.API_URL}/clases`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return NextResponse.json({ ok: true });
}