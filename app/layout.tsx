import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mis Notas",
  description: "Aplicación para organizar tus notas",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <div className="flex min-h-screen bg-gray-50">
          <aside className="hidden w-64 shrink-0 border-r bg-white p-6 md:block">
            <Link href="/" className="mb-10 block text-2xl font-bold text-pink-500">
              ♡ Mis Notas
            </Link>

            <nav className="space-y-4">
              <Link
                href="/notas"
                className="block rounded-xl bg-pink-100 p-3 font-semibold text-pink-600"
              >
                ▣ Todas las notas
              </Link>

              <Link
                href="/notas?filtro=favoritas"
                className="block rounded-xl p-3 text-gray-500 hover:bg-pink-50 hover:text-pink-600"
              >
                ☆ Favoritas
              </Link>

              <Link
                href="/notas?filtro=recientes"
                className="block rounded-xl p-3 text-gray-500 hover:bg-pink-50 hover:text-pink-600"
              >
                ◷ Recientes
              </Link>
            </nav>

            <div className="mt-16 rounded-xl bg-pink-50 p-4">
              <p className="font-semibold text-pink-600">
                Organiza tus ideas
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Guarda tus pensamientos en un solo lugar.
              </p>
            </div>
          </aside>

          <div className="min-w-0 flex-1">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}