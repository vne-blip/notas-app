import { config } from "dotenv";
import { defineConfig } from "drizzle-kit";

// Next.js lee .env.local; drizzle-kit no. Cargamos ambos (el primero que defina gana).
config({ path: ".env.local", quiet: true });
config({ quiet: true });

// Para migraciones usa la conexión DIRECTA (sin pooler) de Neon si existe.
const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

if (!url) {
  throw new Error(
    "Falta DATABASE_URL (o DATABASE_URL_UNPOOLED). Ejecuta `vercel env pull .env.local` o crea .env.local."
  );
}

export default defineConfig({
  out: "./drizzle",
  schema: "./db/schema.ts",
  dialect: "postgresql",
  dbCredentials: { url },
});
