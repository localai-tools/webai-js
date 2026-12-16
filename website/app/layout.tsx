import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "./features/header/header";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const title = "WebAI.js – Run AI locally in your browser";
const description = "An open-source TypeScript SDK by Peleg Zhang. Run AI models with WebGPU or WebAssembly, without API keys or SDK telemetry. Explore browser models on LocalAI Tools.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Peleg Zhang" }],
  openGraph: { title, description, siteName: "WebAI.js", type: "website" },
  icons: { icon: "/webai.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[#09090c] antialiased`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
