import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";

export const metadata: Metadata = {
  title: "NutriTrack - Pelacak Nutrisi",
  description: "Catat makanan dan pantau target nutrisi dengan cepat.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="antialiased">
        <Navigation />
        <main className="mx-auto max-w-5xl p-4 pb-24 md:pb-6 md:pl-24 lg:pl-60">
          {children}
        </main>
      </body>
    </html>
  );
}