import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saylee Ramteke — Midnight Observatory",
  description:
    "Portfolio of Saylee Ramteke, Computer Science & Business undergraduate at IIIT Lucknow — building full-stack applications, exploring blockchain technologies, and solving algorithmic problems.",
  keywords: [
    "Saylee Ramteke",
    "IIIT Lucknow",
    "Software Developer",
    "Apheresis",
    "JanMitra",
    "Spring Boot",
    "FastAPI",
    "React",
  ],
  authors: [{ name: "Saylee Ramteke" }],
  openGraph: {
    title: "Saylee Ramteke — Software Developer",
    description:
      "Somewhere between logic & imagination — full-stack engineering, AI systems, and competitive programming.",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <head>
        <meta name="color-scheme" content="dark" />
        <meta name="darkreader-lock" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
