import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CineScope — IMDb Movie Sentiment Analyzer",
  description:
    "Enter any IMDb ID to get rich movie details and AI-powered audience sentiment analysis.",
  keywords: ["movies", "imdb", "sentiment", "ai", "film analysis"],
  openGraph: {
    title: "CineScope — IMDb Movie Sentiment Analyzer",
    description: "AI-powered movie sentiment analysis",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="grain min-h-screen bg-[#0a0a0a] text-white antialiased font-(--font-body)">
        {children}
      </body>
    </html>
  );
}