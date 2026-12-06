import { eq, and, or, ilike } from "drizzle-orm";
import { db } from "@/db";
import { notas } from "@/db/schema";

export type Nota = typeof notas.$inferSelect;

export async function obtenerNotas(busqueda?: string): Promise<Nota[]> {
  const texto = busqueda?.trim();

  if (texto) {
    return db
      .select()
      .from(notas)
      .where(
        and(
          eq(notas.archivada, false),
          or(
            ilike(notas.titulo, `%${texto}%`),
            ilike(notas.contenido, `%${texto}%`)
          )
        )
      )
      .orderBy(notas.id);
  }

  return db
    .select()
    .from(notas)
    .where(eq(notas.archivada, false))
    .orderBy(notas.id);
}

export async function obtenerNota(
  id: number
): Promise<Nota | undefined> {
  if (!Number.isInteger(id)) return undefined;

  const [nota] = await db
    .select()
    .from(notas)
    .where(eq(notas.id, id));

  return nota;
}

export async function crearNota(datos: {
  titulo: string;
  contenido: string;
}) {
  await db.insert(notas).values(datos);
}