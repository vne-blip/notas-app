CREATE TABLE "usuarios" (
    "id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    "nombre" varchar(100) NOT NULL,
    "correo" varchar(255) NOT NULL UNIQUE,
    "contrasena" text NOT NULL,
    "creado_en" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "notas" (
    "id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    "usuario_id" integer REFERENCES "usuarios"("id"),
    "titulo" varchar(255) NOT NULL,
    "contenido" text NOT NULL,
    "creada_en" timestamp with time zone DEFAULT now() NOT NULL,
    "archivada" boolean DEFAULT false NOT NULL
);