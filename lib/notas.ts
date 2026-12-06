export type Nota = {
  id: number;
  titulo: string;
  contenido: string;
  creadaEn: Date;
  archivada: boolean;
};

const datos: Nota[] = [
  {
    id: 1,
    titulo: "Comprar café",
    contenido: "Comprar granos de café para la semana.",
    creadaEn: new Date("2026-12-05"),
    archivada: false,
  },
  {
    id: 2,
    titulo: "Estudiar Next.js",
    contenido: "Repasar layouts, rutas y componentes.",
    creadaEn: new Date("2026-12-05"),
    archivada: false,
  },
  {
    id: 3,
    titulo: "Proyecto de notas",
    contenido: "Continuar desarrollando la aplicación de notas.",
    creadaEn: new Date("2026-12-05"),
    archivada: false,
  },
];

export async function obtenerNotas(): Promise<Nota[]> {
  return datos;
}

export async function obtenerNota(
  id: number
): Promise<Nota | undefined> {
  if (!Number.isInteger(id)) return undefined;

  return datos.find((nota) => nota.id === id);
}