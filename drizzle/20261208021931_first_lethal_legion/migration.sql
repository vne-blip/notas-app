CREATE TABLE "usuarios" (
    "id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    "nombre" varchar(100) NOT NULL,
    "correo" varchar(255) NOT NULL UNIQUE,
    "contrasena" text NOT NULL,
    "creado_en" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "notas" ADD COLUMN "usuario_id" integer;
--> statement-breakpoint
ALTER TABLE "notas" ADD CONSTRAINT "notas_usuario_id_usuarios_id_fkey"
FOREIGN KEY ("usuario_id") REFERENCES "usuarios"("id");