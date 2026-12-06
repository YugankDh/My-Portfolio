import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Yugank Dhanderiya | Neural Cosmos — AI & ML Engineer",
  description:
    "Explore the Neural Cosmos of Yugank Dhanderiya: an interactive 3D fly-through portfolio exploring Deep Learning, Computer Vision, Transformers, and Neural Architectures.",
  keywords: [
    "Yugank Dhanderiya",
    "AI Engineer",
    "Machine Learning",
    "Deep Learning",
    "Computer Vision",
    "Neural Network",
    "Transformers",
    "Portfolio",
  ],
  authors: [{ name: "Yugank Dhanderiya", url: "https://github.com/YugankDh" }],
  openGraph: {
    title: "Yugank Dhanderiya | Neural Cosmos — AI/ML Engineer",
    description:
      "A 3D neural network universe showcasing real-world AI/ML architectures and deep learning applications.",
    type: "website",
    url: "https://github.com/YugankDh",
  },
};

export const viewport: Viewport = {
  themeColor: "#1F1727",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} dark h-full antialiased selection:bg-[#C6B6F0]/30 selection:text-[#F3E9DC]`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full bg-[#1F1727] text-[#F3E9DC] font-sans antialiased overflow-x-hidden"
      >
        {children}
      </body>
    </html>
  );
}
