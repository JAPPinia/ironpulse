import { NextResponse } from "next/server";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ claseId: string }> }
) {
  const { claseId } = await params;

  console.log("✅ Param claseId:", claseId);

  const res = await fetch(
    `${process.env.API_URL}/reservas/clases?claseId=${claseId}`,
    { cache: "no-store" }
  );

  return NextResponse.json(await res.json());
}
