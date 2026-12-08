import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import bcrypt from "bcrypt";
import { SignJWT } from "jose";

import { db } from "../../../db";
import { usuarios } from "../../../db/schema";

export async function POST(request: Request) {
  try {
    const datos = await request.json();

    const correo =
      typeof datos.correo === "string"
        ? datos.correo.trim().toLowerCase()
        : "";

    const contrasena =
      typeof datos.contrasena === "string"
        ? datos.contrasena
        : "";

    if (!correo || !contrasena) {
      return NextResponse.json(
        { mensaje: "Ingresa tu correo y contraseña." },
        { status: 400 }
      );
    }

    const resultado = await db
      .select()
      .from(usuarios)
      .where(eq(usuarios.correo, correo))
      .limit(1);

    if (resultado.length === 0) {
      return NextResponse.json(
        { mensaje: "Correo o contraseña incorrectos." },
        { status: 401 }
      );
    }

    const usuario = resultado[0];

    const contrasenaCorrecta = await bcrypt.compare(
      contrasena,
      usuario.contrasena
    );

    if (!contrasenaCorrecta) {
      return NextResponse.json(
        { mensaje: "Correo o contraseña incorrectos." },
        { status: 401 }
      );
    }

    const secreto = process.env.SESSION_SECRET;

    if (!secreto) {
      throw new Error("Falta configurar SESSION_SECRET.");
    }

    const clave = new TextEncoder().encode(secreto);

    const token = await new SignJWT({
      nombre: usuario.nombre,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setSubject(String(usuario.id))
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(clave);

    const respuesta = NextResponse.json(
      { mensaje: "Inicio de sesión correcto." },
      { status: 200 }
    );

    respuesta.cookies.set("sesion", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return respuesta;
  } catch (error) {
    console.error("Error al iniciar sesión:", error);

    return NextResponse.json(
      { mensaje: "Ocurrió un error al iniciar sesión." },
      { status: 500 }
    );
  }
}