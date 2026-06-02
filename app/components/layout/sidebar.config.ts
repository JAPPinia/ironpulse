export type SidebarItem = {
  label: string;
  href: string;
  icon?: string;
  roles: Array<"ADMIN" | "USER">;
};

export type SidebarSection = {
  title: string;
  items: SidebarItem[];
};

export const SIDEBAR_SECTIONS: SidebarSection[] = [
  {
    title: "Reservas",
    items: [
      {
        label: "Calendario",
        href: "/calendario",
        icon: "📅",
        roles: ["USER", "ADMIN"],
      }
    ],
  },
  {
    title: "Gestión",
    items: [
      {
        label: "Clases",
        href: "/admin/clases",
        icon: "🏋️",
        roles: ["ADMIN"],
      },
      {
        label: "Reservas",
        href: "/admin/reservas",
        icon: "🏋️",
        roles: ["ADMIN"],
      },
      {
        label: "Usuarios",
        href: "/admin/usuarios",
        icon: "👥",
        roles: ["ADMIN"],
      },
    ],
  },
];