import {
  boolean,
  doublePrecision,
  integer,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const usuarios = pgTable("usuarios", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  nombre: varchar({ length: 100 }).notNull(),
  correo: varchar({ length: 255 }).notNull().unique(),
  contrasena: text().notNull(),
  creadoEn: timestamp("creado_en", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export const notas = pgTable("notas", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  usuarioId: integer("usuario_id").references(() => usuarios.id),
  titulo: varchar({ length: 255 }).notNull(),
  contenido: text().notNull(),
  creadaEn: timestamp("creada_en", { withTimezone: true })
    .defaultNow()
    .notNull(),
  archivada: boolean().notNull().default(false),
  latitud: doublePrecision(),
  longitud: doublePrecision(),
});