"use client";

import { useActionState } from "react";
import Link from "next/link";
import { actualizarNotaAction } from "@/app/notas/actions";

interface Props {
  id: number;
  titulo: string;
  contenido: string;
}

export function FormularioEditarNota({
  id,
  titulo,
  contenido,
}: Props) {
  const accionEditar = actualizarNotaAction.bind(null, id);

  const [estado, accion, pendiente] = useActionState(accionEditar, {
    error: null,
  });

  return (
    <form action={accion} className="mt-4 flex max-w-xl flex-col gap-4">
      {estado.error && (
        <p
          role="alert"
          className="rounded border border-red-500 p-3 text-red-500"
        >
          {estado.error}
        </p>
      )}

      <input
        name="titulo"
        defaultValue={titulo}
        maxLength={255}
        placeholder="Título"
        className="rounded border p-2"
      />

      <textarea
        name="contenido"
        defaultValue={contenido}
        rows={5}
        placeholder="Contenido"
        className="rounded border p-2"
      />

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pendiente}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {pendiente ? "Guardando..." : "Guardar cambios"}
        </button>

        <Link
          href={`/notas/${id}`}
          className="rounded border px-4 py-2 hover:bg-zinc-100"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}