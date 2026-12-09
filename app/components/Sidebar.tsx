"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  if (pathname === "/registro" || pathname === "/login") {
    return null;
  }

  const enlaces = [
    { nombre: "Inicio", ruta: "/" },
    { nombre: "Todas las notas", ruta: "/notas" },
    { nombre: "Favoritas", ruta: "/notas?filtro=favoritas" },
    { nombre: "Recientes", ruta: "/notas?filtro=recientes" },
  ];

  return (
    <aside className="hidden w-64 shrink-0 border-r bg-white p-6 md:flex md:flex-col">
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

      <div className="mt-auto">
        <div className="mb-5 rounded-xl bg-pink-50 p-4">
          <p className="font-semibold text-pink-600">
            Organiza tus ideas
          </p>
          <p className="mt-2 text-sm text-gray-500">
            Guarda tus pensamientos en un solo lugar.
          </p>
        </div>

        <form action="/api/logout" method="POST">
          <button
            type="submit"
            className="w-full rounded-xl border border-pink-200 p-3 font-semibold text-pink-600 hover:bg-pink-50"
          >
            Cerrar sesión
          </button>
        </form>
      </div>
    </aside>
  );
}