import { Suspense } from "react";
import { obtenerNotas } from "@/lib/notas";
import { TablaNotas } from "@/components/TablaNotas";

type Props = {
  searchParams: Promise<{
    buscar?: string;
  }>;
};

async function ListaNotas({
  buscar,
}: {
  buscar?: string;
}) {
  const notas = await obtenerNotas(buscar);

  return <TablaNotas notas={notas} />;
}

export default async function NotasPage({ searchParams }: Props) {
  const parametros = await searchParams;
  const buscar = parametros.buscar ?? "";

  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold">Mis notas</h1>

      <form method="GET" className="mt-4 mb-6 flex max-w-xl gap-2">
        <input
          type="text"
          name="buscar"
          defaultValue={buscar}
          placeholder="Buscar notas..."
          className="w-full rounded-lg border p-3"
        />

        <button
          type="submit"
          className="rounded-lg bg-pink-600 px-5 py-2 text-white hover:bg-pink-700"
        >
          Buscar
        </button>
      </form>

      <Suspense fallback={<p className="mt-4">Cargando notas...</p>}>
        <ListaNotas buscar={buscar} />
      </Suspense>
    </main>
  );
}