import Link from "next/link";

type Nota = {
  id: number | string;
  titulo: string;
  contenido: string;
};

type Props = {
  notas: Nota[];
};

export function TablaNotas({ notas }: Props) {
  return (
    <>
      {/* Vista para celulares */}
      <div className="grid gap-4 md:hidden">
        {notas.map((nota) => (
          <article
            key={nota.id}
            className="rounded-xl border bg-white p-4 shadow-sm"
          >
            <h3 className="font-bold text-gray-800">
              {nota.titulo}
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {nota.contenido}
            </p>

            <Link
              href={`/notas/${nota.id}`}
              className="mt-3 inline-block text-sm font-semibold text-pink-600"
            >
              Ver nota →
            </Link>
          </article>
        ))}
      </div>

      {/* Vista para computadoras */}
      <div className="hidden overflow-x-auto rounded-xl border bg-white md:block">
        <table className="w-full text-left">
          <thead className="bg-pink-50">
            <tr>
              <th className="p-4">Título</th>
              <th className="p-4">Contenido</th>
              <th className="p-4">Acciones</th>
            </tr>
          </thead>

          <tbody>
            {notas.map((nota) => (
              <tr key={nota.id} className="border-t">
                <td className="p-4 font-semibold">
                  {nota.titulo}
                </td>

                <td className="max-w-md truncate p-4 text-gray-500">
                  {nota.contenido}
                </td>

                <td className="p-4">
                  <Link
                    href={`/notas/${nota.id}`}
                    className="font-semibold text-pink-600 hover:underline"
                  >
                    Ver nota
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {notas.length === 0 && (
        <p className="mt-6 text-center text-gray-500">
          Todavía no tienes notas guardadas.
        </p>
      )}
    </>
  );
}