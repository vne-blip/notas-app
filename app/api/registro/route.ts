import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";

import { db } from "@/db";
import { usuarios } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const datos = await request.json();

    const nombre = datos.nombre?.trim();
    const correo = datos.correo?.trim().toLowerCase();
    const contrasena = datos.contrasena;

    if (
      typeof nombre !== "string" ||
      typeof correo !== "string" ||
      typeof contrasena !== "string"
    ) {
      return NextResponse.json(
        { mensaje: "Completa todos los campos correctamente." },
        { status: 400 }
      );
    }

    if (!nombre || !correo || contrasena.length < 8) {
      return NextResponse.json(
        { mensaje: "Revisa los datos. La contraseña debe tener al menos 8 caracteres." },
        { status: 400 }
      );
    }

    if (Buffer.byteLength(contrasena, "utf8") > 72) {
      return NextResponse.json(
        { mensaje: "La contraseña es demasiado larga." },
        { status: 400 }
      );
    }

    const usuarioExistente = await db
      .select()
      .from(usuarios)
      .where(eq(usuarios.correo, correo))
      .limit(1);

    if (usuarioExistente.length > 0) {
      return NextResponse.json(
        { mensaje: "Este correo ya está registrado." },
        { status: 409 }
      );
    }

    const contrasenaSegura = await bcrypt.hash(contrasena, 12);

    await db.insert(usuarios).values({
      nombre,
      correo,
      contrasena: contrasenaSegura,
    });

    return NextResponse.json(
      { mensaje: "¡Tu cuenta se creó correctamente!" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error al registrar usuario:", error);

    return NextResponse.json(
      { mensaje: "Ocurrió un error al crear la cuenta." },
      { status: 500 }
    );
  }
}