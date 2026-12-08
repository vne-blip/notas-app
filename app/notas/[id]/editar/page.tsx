import { redirect, notFound } from "next/navigation";
import { obtenerUsuarioId } from "@/lib/auth";
import { obtenerNota } from "@/lib/notas";
import { FormularioEditarNota } from "@/components/FormularioEditarNota";

export default async function EditarNotaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const usuarioId = await obtenerUsuarioId();

  if (!usuarioId) redirect("/login");

  const { id } = await params;
  const nota = await obtenerNota(Number(id), usuarioId);

  if (!nota) notFound();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold">Editar nota</h1>

      <FormularioEditarNota
        id={nota.id}
        titulo={nota.titulo}
        contenido={nota.contenido}
      />
    </main>
  );
}