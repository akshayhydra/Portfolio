import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Akshay Vijay Tare | Portfolio",
  description: "B.Sc. IT Graduate, Frontend Developer, & Graphic Designer based in Thane, Maharashtra. Dynamic digital designs, mobile game developer, and innovative tech solutions.",
  keywords: ["Akshay Vijay Tare", "Frontend Developer", "Graphic Designer", "B.Sc. IT", "Portfolio", "Next.js", "Tailwind CSS"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased bg-navy-950 text-foreground selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
