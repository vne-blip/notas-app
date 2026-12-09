import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { obtenerNota } from "@/lib/notas";
import { obtenerUsuarioId } from "@/lib/auth";
import { UbicacionNota } from "@/components/UbicacionNota";
import { eliminarNotaAction } from "@/app/notas/actions";

export const instant = false;

export default async function NotaDetalle({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const usuarioId = await obtenerUsuarioId();

  if (!usuarioId) {
    redirect("/login");
  }

  const { id } = await params;
  const nota = await obtenerNota(Number(id), usuarioId);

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
        <h1 className="text-3xl font-bold">
          {nota.titulo}
        </h1>

        <p className="mt-4 whitespace-pre-wrap text-gray-700">
          {nota.contenido}
        </p>

        <p className="mt-6 text-sm text-gray-500">
          Fecha: {nota.creadaEn.toLocaleDateString("es-MX")}
        </p>

        <hr className="my-5" />

        <div className="mb-5 flex flex-wrap gap-3">
          <Link
            href={`/notas/${nota.id}/editar`}
            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Editar nota
          </Link>

          <form action={eliminarNotaAction.bind(null, nota.id)}>
            <button
              type="submit"
              className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
            >
              Eliminar nota
            </button>
          </form>
        </div>

        <h2 className="text-lg font-semibold">
          Ubicación de la nota
        </h2>
<UbicacionNota notaId={nota.id} />
      </article>
    </main>
  );
}