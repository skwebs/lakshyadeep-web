import type { Metadata } from "next";
import { Montserrat, Cinzel, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import { getInstituteAge } from "@/lib/constants";

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-display",
  subsets: ["latin"],
});

const tiroHindi = Tiro_Devanagari_Hindi({
  variable: "--font-hindi",
  weight: "400",
  subsets: ["devanagari", "latin"],
});

export const metadata: Metadata = {
  title: "Lakshya Deep | Best Music & Fine Arts Classes in Hajipur",
  description: `Join Lakshya Deep Sangeet & Chitrakala Prashikshan Kendra for professional training in Music, Dance, and Art. B.A./M.A. degrees available. ${getInstituteAge()}+ years of excellence. Sunday classes.`,
  keywords: [
    "Music classes Hajipur",
    "Art school Bihar",
    "Tabla training",
    "Kathak classes",
    "Fine arts degree",
  ],
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${cinzel.variable} ${tiroHindi.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-background text-foreground font-sans">
        <Header />
        <main className="grow">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
