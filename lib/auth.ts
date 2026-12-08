import { cookies } from "next/headers";
import { jwtVerify } from "jose";

export async function obtenerUsuarioId(): Promise<number | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("sesion")?.value;

    if (!token) {
      return null;
    }

    const secreto = process.env.SESSION_SECRET;

    if (!secreto) {
      return null;
    }

    const clave = new TextEncoder().encode(secreto);

    const { payload } = await jwtVerify(token, clave);

    const usuarioId = Number(payload.sub);

    if (!Number.isInteger(usuarioId) || usuarioId <= 0) {
      return null;
    }

    return usuarioId;
  } catch {
    return null;
  }
}