import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ claseId: string }> }
) {
  const { claseId } = await params;

  console.log("✅ claseId:", claseId);

  const res = await fetch(
    `${process.env.API_URL}/clases/${claseId}`,
    { cache: "no-store" }
  );

  return NextResponse.json(await res.json());
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ claseId: string }> }
) {
  const { claseId } = await params;

  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();

  await fetch(`${process.env.API_URL}/clases/${claseId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  return NextResponse.json({ ok: true });
}

