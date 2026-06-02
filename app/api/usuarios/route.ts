import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const page = searchParams.get("page") ?? "1";
  const size = searchParams.get("size") ?? "5";

  const res = await fetch(
    `${process.env.API_URL}/usuarios`,
    {
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store", // importante para paginación
    }
  );

  if (!res.ok) {
    return NextResponse.json(
      { error: "Error obteniendo usuarios" },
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

  await fetch(`${process.env.API_URL}/usuarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return NextResponse.json({ ok: true });
}