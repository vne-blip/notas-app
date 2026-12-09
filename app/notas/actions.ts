"use server";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { obtenerUsuarioId } from "@/lib/auth";
import {
  crearNota,
  actualizarNota,
  eliminarNota,
  guardarUbicacionNota,
} from "@/lib/notas";
const esquemaNota = z.object({
  titulo: z.string().trim().min(1, "El título es obligatorio").max(255),
  contenido: z.string().trim().min(1, "El contenido es obligatorio"),
});

export async function crearNotaAction(
  _estado: { error: string | null },
  formData: FormData,
): Promise<{ error: string | null }> {
  const usuarioId = await obtenerUsuarioId();

  if (!usuarioId) {
    redirect("/login");
  }

  const resultado = esquemaNota.safeParse({
    titulo: formData.get("titulo"),
    contenido: formData.get("contenido"),
  });

  if (!resultado.success) {
    return { error: resultado.error.issues[0].message };
  }

  await crearNota({
    ...resultado.data,
    usuarioId,
  });

  revalidatePath("/notas");

  redirect("/notas");
}
export async function actualizarNotaAction(
  id: number,
  _estado: { error: string | null },
  formData: FormData
): Promise<{ error: string | null }> {
  const usuarioId = await obtenerUsuarioId();
  if (!usuarioId) redirect("/login");

  if (!Number.isInteger(id) || id <= 0) {
    return { error: "La nota no es válida." };
  }

  const resultado = esquemaNota.safeParse({
    titulo: formData.get("titulo"),
    contenido: formData.get("contenido"),
  });

  if (!resultado.success) {
    return { error: resultado.error.issues[0].message };
  }

  await actualizarNota(id, usuarioId, resultado.data);

  revalidatePath("/notas");
  revalidatePath(`/notas/${id}`);

  redirect(`/notas/${id}`);
}
export async function eliminarNotaAction(id: number) {
  const usuarioId = await obtenerUsuarioId();

  if (!usuarioId) redirect("/login");

  if (!Number.isInteger(id) || id <= 0) {
    redirect("/notas");
  }

  await eliminarNota(id, usuarioId);

  revalidatePath("/notas");
  redirect("/notas");
}
export async function guardarUbicacionNotaAction(
  id: number,
  latitud: number,
  longitud: number
) {
  const usuarioId = await obtenerUsuarioId();

  if (!usuarioId) redirect("/login");

  if (
    !Number.isInteger(id) ||
    id <= 0 ||
    !Number.isFinite(latitud) ||
    !Number.isFinite(longitud) ||
    latitud < -90 ||
    latitud > 90 ||
    longitud < -180 ||
    longitud > 180
  ) {
    return { error: "Los datos de ubicación no son válidos." };
  }

  await guardarUbicacionNota(
    id,
    usuarioId,
    latitud,
    longitud
  );

  revalidatePath(`/notas/${id}`);

  return { error: null };
}