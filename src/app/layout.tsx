import type { Metadata } from "next";
import { Space_Grotesk, Manrope, Instrument_Serif } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vishakha Agrawal — The Making of a Builder | Full Stack Developer",
  description:
    "An interactive personal documentary and editorial portfolio of Vishakha Agrawal, Full Stack Developer. Curiosity became code. Code became creation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen bg-[#0C0F14] text-[#F4F1EA] antialiased">
        {children}
      </body>
    </html>
  );
}
