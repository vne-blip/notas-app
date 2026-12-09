"use client";

import { Suspense } from "react";
import Sidebar from "./Sidebar";

// No usamos usePathname aquí: con cacheComponents debe ir dentro de <Suspense>.
// Sidebar decide por sí mismo si se oculta en /login y /registro.
export default function ContenidoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50 md:flex-row">
      <Suspense fallback={null}>
        <Sidebar />
      </Suspense>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
