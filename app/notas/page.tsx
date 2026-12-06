import { Suspense } from "react";
import { obtenerNotas } from "@/lib/notas";
import { TablaNotas } from "@/components/TablaNotas";

async function ListaNotas() {
  const notas = await obtenerNotas();

  return <TablaNotas notas={notas} />;
}

export default function NotasPage() {
  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Mis notas</h1>

      <Suspense fallback={<p className="mt-4">Cargando notas...</p>}>
        <ListaNotas />
      </Suspense>
    </main>
  );
}