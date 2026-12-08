"use client";

import { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  async function iniciarSesion(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMensaje("");
    setCargando(true);

    try {
      const respuesta = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ correo, contrasena }),
      });

      const datos = await respuesta.json();
      setMensaje(datos.mensaje);

      if (respuesta.ok) {
        window.location.href = "/notas";
      }
    } catch {
      setMensaje("No se pudo iniciar sesión.");
    } finally {
      setCargando(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-pink-50 p-6">
      <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-center text-3xl font-bold text-pink-600">
          Iniciar sesión
        </h1>

        <p className="mb-6 text-center text-gray-500">
          Accede a tu cuenta para consultar tus notas.
        </p>

        <form onSubmit={iniciarSesion} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Correo electrónico
            </label>
            <input
              type="email"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
              className="w-full rounded-lg border border-pink-200 p-3 outline-none focus:border-pink-500"
              placeholder="correo@ejemplo.com"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Contraseña
            </label>
            <input
              type="password"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              required
              className="w-full rounded-lg border border-pink-200 p-3 outline-none focus:border-pink-500"
              placeholder="Tu contraseña"
            />
          </div>

          <button
            type="submit"
            disabled={cargando}
            className="w-full rounded-lg bg-pink-500 p-3 font-semibold text-white hover:bg-pink-600 disabled:opacity-50"
          >
            {cargando ? "Ingresando..." : "Iniciar sesión"}
          </button>
        </form>

        {mensaje && (
          <p className="mt-4 text-center text-sm text-pink-600">
            {mensaje}
          </p>
        )}

        <p className="mt-6 text-center text-sm text-gray-600">
          ¿No tienes una cuenta?{" "}
          <Link href="/registro" className="font-semibold text-pink-600">
            Regístrate
          </Link>
        </p>
      </section>
    </main>
  );
}