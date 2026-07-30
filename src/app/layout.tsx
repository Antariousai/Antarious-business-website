import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Antarious AI — You do what you love. Freya handles the rest.",
  description:
    "Freya runs your marketing, sales, and Finance inside Antarious AI — she drafts everything, you just approve. Start free, no credit card required.",
  metadataBase: new URL("https://www.antarious.com"),
  openGraph: {
    title: "Antarious AI — You do what you love. Freya handles the rest.",
    description:
      "Freya runs your marketing, sales, and Finance inside Antarious AI. She drafts everything; you just approve.",
    url: "https://www.antarious.com",
    siteName: "Antarious AI",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f8fc",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
