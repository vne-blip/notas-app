import Link from "next/link";
export default function Home() {
  const notas = [
    {
      titulo: "Bienvenido a Notas",
      contenido: "Esta es tu primera nota. Aquí podrás guardar tus ideas y pendientes.",
      fecha: "Hoy",
      color: "bg-pink-100",
    },
    {
      titulo: "Tareas pendientes",
      contenido: "Organizar mis actividades y trabajos escolares.",
      fecha: "Ayer",
      color: "bg-purple-100",
    },
    {
      titulo: "Ideas para proyectos",
      contenido: "Anotar nuevas ideas para mis próximos proyectos.",
      fecha: "Ayer",
      color: "bg-blue-100",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">

      <div className="flex min-h-screen">

        {/* Barra lateral */}
        <aside className="hidden w-64 border-r bg-white p-6 md:block">

          <h1 className="mb-10 text-2xl font-bold text-pink-500">
            ♡ Mis Notas
          </h1>

          <nav className="space-y-4">
            <p className="rounded-xl bg-pink-100 p-3 font-semibold text-pink-600">
              ▣ Todas las notas
            </p>

            <p className="p-3 text-gray-500">
              ☆ Favoritas
            </p>

            <p className="p-3 text-gray-500">
              ◷ Recientes
            </p>
          </nav>

          <div className="mt-16 rounded-xl bg-pink-50 p-4">
            <p className="font-semibold text-pink-600">
              Organiza tus ideas
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Guarda tus pensamientos en un solo lugar.
            </p>
          </div>

        </aside>

        {/* Contenido principal */}
        <section className="flex-1 p-6 md:p-10">

          <header className="mb-10 flex flex-wrap items-center justify-between gap-4">

            <div>
              <h2 className="text-3xl font-bold">
                Mis notas
              </h2>

              <p className="mt-2 text-gray-500">
                Organiza tus ideas y actividades.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
  <Link
    href="/notas"
    className="rounded-xl border border-pink-500 px-5 py-3 font-semibold text-pink-600 hover:bg-pink-50"
  >
    Ver mis notas
  </Link>
  
  <button className="rounded-xl bg-pink-500 px-5 py-3 font-semibold text-white shadow hover:bg-pink-600">
    + Nueva nota
  </button>
</div>

          </header>

          {/* Buscador */}
          <div className="mb-8">

            <input
              type="text"
              placeholder="Buscar una nota..."
              className="w-full rounded-xl border border-gray-200 bg-white p-4 outline-none focus:border-pink-400 md:w-96"
            />

          </div>

          {/* Listado de notas */}
          <div className="mb-5 flex items-center justify-between">

            <h3 className="text-xl font-semibold">
              Todas las notas
            </h3>

            <span className="text-sm text-gray-400">
              {notas.length} notas
            </span>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {notas.map((nota, index) => (

              <article
                key={index}
                className={`${nota.color} min-h-48 rounded-2xl p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md`}
              >

                <div className="mb-5 flex justify-between">

                  <span className="text-sm text-gray-500">
                    {nota.fecha}
                  </span>

                  <span>♡</span>

                </div>

                <h4 className="mb-3 text-lg font-bold">
                  {nota.titulo}
                </h4>

                <p className="text-sm leading-6 text-gray-600">
                  {nota.contenido}
                </p>

              </article>

            ))}

          </div>

        </section>

      </div>

    </main>
  );
}