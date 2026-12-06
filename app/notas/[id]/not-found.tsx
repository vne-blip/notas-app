import Link from "next/link";

export default function NotaNoEncontrada() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <h1 className="text-3xl font-bold">
        Nota no encontrada
      </h1>

      <p className="mt-3 text-gray-600">
        La nota que buscas no existe.
      </p>

      <Link
        href="/notas"
        className="mt-6 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Volver a mis notas
      </Link>
    </main>
  );
}