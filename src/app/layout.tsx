import type { Metadata } from "next";
import { Quicksand, Rubik } from "next/font/google";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-quicksand",
  display: "swap",
});

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rubik",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Minha Galáxia · O Céu das Nossas Noites",
  description:
    "Descubra como era o céu estrelado em uma data e local especial.",
  keywords: [
    "mapa estelar",
    "astronomia",
    "céu noturno",
    "estrelas",
    "minha galáxia",
  ],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "Minha Galáxia · O Céu da Sua Noite",
    description:
      "Descubra como era o céu estrelado em uma data e local especial.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${quicksand.variable} ${rubik.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
