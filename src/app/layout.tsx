import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { SpeedInsights } from "@vercel/speed-insights/next";
const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: "DataBencana — Manajemen Data Bencana Nasional",
  description:
    "Platform analisis dan manajemen data bencana nasional. Pra-bencana, saat-bencana, dan pasca-bencana dalam satu ekosistem data.",
  keywords: ["bencana", "BNPB", "BPBD", "geospasial", "manajemen bencana", "peta bencana Indonesia"],
  icons: {
    icon: "/logo/logofavicon.png",
    shortcut: "/logo/logofavicon.png",
    apple: "/logo/logofavicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" data-theme="light" className={cn("font-sans", inter.variable)}>
      <body className="antialiased">
        <ThemeProvider>
          {children}
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
