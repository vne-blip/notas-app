import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import Sidebar from "./components/Sidebar";
import "./globals.css";
import { RegistrarSW } from "@/components/RegistrarSW";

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
        <div className="flex min-h-screen bg-gray-50">
          <Suspense fallback={<aside className="w-64 bg-white" />}>
            <Sidebar />
          </Suspense>

          <div className="min-w-0 flex-1">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}