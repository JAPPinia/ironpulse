import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Sidebar from "@/app/components/layout/sidebar.tsx";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) return null;

  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar role={session.user.role} />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}