import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function RoleGuard({
  role,
  children,
}: {
  role: "ADMIN" | "USER";
  children: React.ReactNode;
}) {
  const session = await auth();

  if (!session || session.user.role !== role) {
    redirect("/login");
  }

  return children;
}