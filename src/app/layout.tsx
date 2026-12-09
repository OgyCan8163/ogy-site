import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { TwinChat } from "@/components/TwinChat";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Ogy Cangoz | Staff Data & Analytics Engineer",
  description:
    "Staff-level data and analytics engineer, most recently at Warner Bros. Discovery. Building AI-powered analytics, scalable data platforms and trusted decision-support systems.",
  openGraph: {
    title: "Ogy Cangoz | Staff Data & Analytics Engineer",
    description: "Building AI-powered analytics that scale.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#08080a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
    >
      <body className="grain min-h-full bg-ink text-fg">
        {children}
        <TwinChat />
      </body>
    </html>
  );
}
