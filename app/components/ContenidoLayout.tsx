"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";

export default function ContenidoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const ocultarMenu =
    pathname === "/registro" || pathname === "/login";

  if (ocultarMenu) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Suspense fallback={<aside className="w-64 bg-white" />}>
        <Sidebar />
      </Suspense>

      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}