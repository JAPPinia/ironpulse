import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ reservaId: string }> }
) {
  const { reservaId } = await params;

  // ✅ Obtener sesión
  const session = await getServerSession(authOptions);
  if (!session || !session.user?.id) {
    return NextResponse.json(
      { error: "No autenticado" },
      { status: 401 }
    );
  }

  const usuarioId = session.user.id;

  // ✅ Llamar al backend real
  const res = await fetch(
    `${process.env.API_URL}/reservas/${reservaId}`,
    {
      method: "DELETE",
    }
  );

  if (!res.ok) {
    return NextResponse.json(
      { error: "No se pudo cancelar la reserva" },
      { status: res.status }
    );
  }

  return NextResponse.json({ ok: true });
}