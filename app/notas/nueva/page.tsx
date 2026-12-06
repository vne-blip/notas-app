import { FormularioCrearNota } from "@/components/FormularioCrearNota";

export default function NuevaNotaPage() {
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