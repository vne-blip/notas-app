import { eq, and, or, ilike } from "drizzle-orm";
import { db } from "@/db";
import { notas } from "@/db/schema";

export type Nota = typeof notas.$inferSelect;

export async function obtenerNotas(
  usuarioId: number,
  busqueda?: string
): Promise<Nota[]> {
  const texto = busqueda?.trim();

  const condiciones = [
    eq(notas.usuarioId, usuarioId),
    eq(notas.archivada, false),
  ];

  if (texto) {
    condiciones.push(
      or(
        ilike(notas.titulo, `%${texto}%`),
        ilike(notas.contenido, `%${texto}%`)
      )!
    );
  }

  return db
    .select()
    .from(notas)
    .where(and(...condiciones))
    .orderBy(notas.id);
}

export async function obtenerNota(
  id: number,
  usuarioId: number
): Promise<Nota | undefined> {
  if (!Number.isInteger(id)) return undefined;

  const [nota] = await db
    .select()
    .from(notas)
    .where(
      and(
        eq(notas.id, id),
        eq(notas.usuarioId, usuarioId)
      )
    );

  return nota;
}

export async function crearNota(datos: {
  titulo: string;
  contenido: string;
  usuarioId: number;
}) {
  await db.insert(notas).values(datos);
}

export async function actualizarNota(
  id: number,
  usuarioId: number,
  datos: {
    titulo: string;
    contenido: string;
  }
) {
  await db
    .update(notas)
    .set(datos)
    .where(
      and(
        eq(notas.id, id),
        eq(notas.usuarioId, usuarioId)
      )
    );
}

export async function eliminarNota(
  id: number,
  usuarioId: number
) {
  await db
    .delete(notas)
    .where(
      and(
        eq(notas.id, id),
        eq(notas.usuarioId, usuarioId)
      )
    );
}

export async function guardarUbicacionNota(
  id: number,
  usuarioId: number,
  latitud: number,
  longitud: number
) {
  await db
    .update(notas)
    .set({
      latitud,
      longitud,
    })
    .where(
      and(
        eq(notas.id, id),
        eq(notas.usuarioId, usuarioId)
      )
    );
}