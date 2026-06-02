"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { signOut } from "next-auth/react";

export default function Sidebar({ role }: { role: "ADMIN" | "USER" }) {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `block rounded px-3 py-2 transition ${
      pathname.startsWith(path)
        ? "bg-zinc-800 text-white"
        : "text-zinc-300 hover:bg-zinc-800"
    }`;

  return (
    <aside className="w-64 bg-zinc-900 text-white flex flex-col">
      {/* LOGO */}
      <Link href="/calendario" className="w-full">
        <Image
          src="/ironpulse.png"
          alt="IronPulse"
          width={400}
          height={200}
          className="w-full h-auto object-contain cursor-pointer"
        />
      </Link>

      {/* NAV */}
      <nav className="flex-1 p-4 space-y-6">
        <div>
          <p className="text-xs uppercase text-zinc-500 mb-2">Reservas</p>

          <Link href="/calendario" className={linkClass("/calendario")}>
            📅 Reservar
          </Link>
        </div>

        {role === "ADMIN" && (
          <div>
            <p className="text-xs uppercase text-zinc-500 mb-2">Gestión</p>

            <Link href="/admin/clases" className={linkClass("/admin/clases")}>
              🏋️ Clases
            </Link>

            <Link href="/admin/reservas" className={linkClass("/admin/reservas")}>
              ✅ Reservas
            </Link>

            <Link href="/admin/usuarios" className={linkClass("/admin/usuarios")}>
              👥 Usuarios
            </Link>
          </div>
        )}
      </nav>

      {/* FOOTER: SALIR */}
      <div className="border-t border-zinc-800 p-4">
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="w-full flex items-center gap-2 px-3 py-2 rounded text-zinc-300 hover:bg-zinc-800 hover:text-white transition"
        >
          🚪 Salir
        </button>
      </div>
    </aside>
  );
}