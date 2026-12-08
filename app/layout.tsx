import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { RegistrarSW } from "@/components/RegistrarSW";
import ContenidoLayout from "./components/ContenidoLayout";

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
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#db2777",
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
        <RegistrarSW />
        <ContenidoLayout>{children}</ContenidoLayout>
      </body>
    </html>
  );
}