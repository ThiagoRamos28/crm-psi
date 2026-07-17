import type { Metadata } from "next";
import { Sora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Corpo & Mente | Psicologia & Neuropsicologia em Brasília",
  description:
    "Espaço Clínico Corpo e Mente — psicologia, neuropsicologia, psicopedagogia, fonoaudiologia e nutrição para crianças, adolescentes, adultos e idosos em Brasília.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${sora.variable} ${plusJakartaSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
