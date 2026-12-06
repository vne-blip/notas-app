import Link from "next/link";
import { notFound } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { UbicacionNota } from "@/components/UbicacionNota";

export const instant = false;
export default async function NotaDetalle({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const nota = await obtenerNota(Number(id));

  if (!nota) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-2xl p-4 md:p-8">
      <Link
        href="/notas"
        className="text-blue-600 hover:underline"
      >
        ← Volver a mis notas
      </Link>

      <article className="mt-6 rounded-lg border p-6">
        <h1 className="text-3xl font-bold">{nota.titulo}</h1>

        <p className="mt-4 whitespace-pre-wrap text-gray-700">
          {nota.contenido}
        </p>

        <p className="mt-6 text-sm text-gray-500">
          Fecha: {nota.creadaEn.toLocaleDateString("es-MX")}
        </p>

        <hr className="my-5" />

        <h2 className="text-lg font-semibold">
          Ubicación de la nota
        </h2>

        <UbicacionNota />
      </article>
    </main>
  );
}