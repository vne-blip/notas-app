import { redirect } from "next/navigation";
import { obtenerUsuarioId } from "@/lib/auth";
import { FormularioCrearNota } from "@/components/FormularioCrearNota";

export default async function NuevaNotaPage() {
  const usuarioId = await obtenerUsuarioId();

  if (!usuarioId) {
    redirect("/login");
  }

  return (
    <main className="p-4 md:p-8">
      <h1 className="text-3xl font-bold text-gray-800">
        Nueva nota
      </h1>

      <p className="mt-2 text-gray-500">
        Escribe una nueva nota para guardar tus ideas.
      </p>

      <FormularioCrearNota />
    </main>
  );
}