import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NOIR — Преміальний стрітвер в Україні",
    template: "%s | NOIR",
  },
  description:
    "Преміальний одяг та взуття з доставкою по всій Україні. Оверсайз-футболки, кросівки, шорти та худі — нові дропи щотижня.",
  keywords: ["одяг", "взуття", "кросівки", "футболки", "Україна", "NOIR", "стрітвер"],
  openGraph: {
    title: "NOIR — Преміальний стрітвер в Україні",
    description: "Нові дропи щотижня. Доставка Новою Поштою по всій Україні.",
    type: "website",
    locale: "uk_UA",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <Navbar />
        <CartDrawer />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
