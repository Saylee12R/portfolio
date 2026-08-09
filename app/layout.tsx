import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Saylee Ramteke — CS Student & Developer",
  description:
    "Portfolio of Saylee Ramteke, a Computer Science & Business student at IIIT Lucknow building full-stack systems, blockchain applications, and contributing to open-source.",
  keywords: [
    "Saylee Ramteke",
    "IIIT Lucknow",
    "Computer Science",
    "Developer",
    "React",
    "Spring Boot",
    "Blockchain",
    "Open Source",
    "Portfolio",
  ],
  authors: [{ name: "Saylee Ramteke" }],
  openGraph: {
    title: "Saylee Ramteke — CS Student & Developer",
    description:
      "Portfolio of Saylee Ramteke — full-stack developer, blockchain enthusiast, and open-source contributor.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Saylee Ramteke — CS Student & Developer",
    description:
      "Portfolio of Saylee Ramteke — full-stack developer, blockchain enthusiast, and open-source contributor.",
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
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
