import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ToastProvider } from "@/components/ToastProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PORTFOLIO_DATA } from "@/data/portfolio";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${PORTFOLIO_DATA.profile.name} — ${PORTFOLIO_DATA.profile.role}`,
  description: PORTFOLIO_DATA.profile.subheadline,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark scroll-smooth ${plusJakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-zinc-50 text-zinc-900 dark:bg-[#070709] dark:text-zinc-100 font-sans antialiased min-h-screen flex flex-col relative overflow-x-hidden">
        <div className="pointer-events-none fixed inset-0 bg-mesh-grid opacity-80 -z-20" />
        <div className="pointer-events-none fixed inset-x-0 top-0 h-[520px] ambient-glow -z-10" />

        <ThemeProvider>
          <ToastProvider>
            <Navbar />
            <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-8 pb-20">
              {children}
            </main>
            <Footer />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
