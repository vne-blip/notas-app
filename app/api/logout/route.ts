import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const respuesta = NextResponse.redirect(
    new URL("/login", "http://localhost:3000")
  );

  respuesta.cookies.set("sesion", "", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return respuesta;
}