import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://backerladen.vercel.app"),
  title: "Bäckerladen – Traditionelle Handwerksbäckerei",
  description: "Handgemachtes Brot und knusprige Brötchen aus traditioneller Bäckerei. Jeden Tag frisch mit natürlichen Zutaten gebacken.",
  openGraph: {
    title: "Bäckerladen – Traditionelle Handwerksbäckerei",
    description: "Handgemachtes Brot & knusprige Brötchen aus traditioneller Backkunst – jeden Morgen ofenfrisch ab 6 Uhr.",
    images: [
      {
        url: "/images/bakery-artisan-hero.png",
        width: 1200,
        height: 630,
        alt: "Bäckerladen Handwerksbrot und Feingebäck",
      },
    ],
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${jakartaSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary-light selection:text-white">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
