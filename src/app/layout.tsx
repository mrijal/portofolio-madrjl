import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import TransitionProvider from "@/components/TransitionProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Preloader from "@/components/Preloader";
import BackToTop from "@/components/BackToTop";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Madrjl | Fullstack Web Developer",
  description: "Portfolio of Madrjl, a Fullstack Web Developer crafting digital experiences that convert.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <body>
        <SmoothScrollProvider>
          <TransitionProvider>
            <Preloader />
            <Navbar />
            {children}
            <Footer />
            <BackToTop />
          </TransitionProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
