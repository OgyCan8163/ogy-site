import type { Metadata, Viewport } from "next";
import { Fraunces, Geist } from "next/font/google";
import "./globals.css";
import { TwinChat } from "@/components/TwinChat";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
// Soft, friendly serif for headings.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
});

export const metadata: Metadata = {
  title: "Ogy Cangoz | Analytics Engineer · Data & AI Products",
  description:
    "Ogy Cangoz, Senior Analytics Engineer, most recently at Warner Bros. Discovery. Building data and AI products end to end. Includes case studies, side projects and Nellie, an AI assistant that answers questions about my work.",
  openGraph: {
    title: "Ogy Cangoz | Analytics Engineer · Data & AI Products",
    description: "Analytics engineering, data and AI products, case studies and side projects.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f2ea",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${fraunces.variable} antialiased`}
    >
      <body className="grain min-h-full bg-ink text-fg">
        {children}
        <TwinChat />
      </body>
    </html>
  );
}
