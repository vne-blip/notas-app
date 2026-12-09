import { NextResponse } from "next/server";

export async function POST(request: Request) {
  // Redirige al /login del mismo sitio desde donde se cerró sesión
  // (localhost, Vercel o el celular). 303 = después de un POST, ir con GET.
  const respuesta = NextResponse.redirect(new URL("/login", request.url), 303);

  respuesta.cookies.set("sesion", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return respuesta;
}