"use client";

import { useState } from "react";
import { guardarUbicacionNotaAction } from "@/app/notas/actions";

export function UbicacionNota({ notaId }: { notaId: number }) {
  const [ubicacion, setUbicacion] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);

  function obtenerUbicacion() {
    setError(null);

    if (!navigator.geolocation) {
      setError("Tu navegador no permite obtener la ubicación.");
      return;
    }

    setCargando(true);

    navigator.geolocation.getCurrentPosition(
      async (posicion) => {
        const latitud = posicion.coords.latitude;
        const longitud = posicion.coords.longitude;

        try {
          const resultado = await guardarUbicacionNotaAction(
            notaId,
            latitud,
            longitud
          );

          if (resultado?.error) {
            setError(resultado.error);
          } else {
            setUbicacion(
              `Latitud: ${latitud} | Longitud: ${longitud}`
            );
          }
        } catch {
          setError("No se pudo guardar la ubicación.");
        } finally {
          setCargando(false);
        }
      },
      () => {
        setError(
          "No se pudo obtener la ubicación. Revisa los permisos del navegador."
        );
        setCargando(false);
      }
    );
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        onClick={obtenerUbicacion}
        disabled={cargando}
        className="rounded-lg bg-pink-600 px-4 py-2 text-white hover:bg-pink-700 disabled:opacity-50"
      >
        {cargando ? "Guardando ubicación..." : "Obtener ubicación"}
      </button>

      {ubicacion && (
        <p className="mt-3 break-words text-sm text-gray-600">
          {ubicacion}
        </p>
      )}

      {error && (
        <p className="mt-3 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}