"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const enlaces = [
    { nombre: "Inicio", ruta: "/" },
    { nombre: "Todas las notas", ruta: "/notas" },
    { nombre: "Favoritas", ruta: "/notas?filtro=favoritas" },
    { nombre: "Recientes", ruta: "/notas?filtro=recientes" },
  ];

  return (
    <aside className="hidden w-64 shrink-0 border-r bg-white p-6 md:block">
      <Link href="/" className="mb-10 block text-2xl font-bold text-pink-500">
        ♡ Mis Notas
      </Link>

      <nav className="space-y-3">
        {enlaces.map((enlace) => {
          const activo =
            pathname === enlace.ruta.split("?")[0] &&
            (enlace.ruta === "/" ||
              (enlace.ruta === "/notas" &&
                enlace.nombre === "Todas las notas"));

          return (
            <Link
              key={enlace.nombre}
              href={enlace.ruta}
              className={`block rounded-xl p-3 font-semibold ${
                activo
                  ? "bg-pink-100 text-pink-600"
                  : "text-gray-500 hover:bg-pink-50 hover:text-pink-600"
              }`}
            >
              {enlace.nombre}
            </Link>
          );
        })}
      </nav>

      <div className="mt-16 rounded-xl bg-pink-50 p-4">
        <p className="font-semibold text-pink-600">Organiza tus ideas</p>
        <p className="mt-2 text-sm text-gray-500">
          Guarda tus pensamientos en un solo lugar.
        </p>
      </div>
    </aside>
  );
}