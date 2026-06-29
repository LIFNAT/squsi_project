import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "./components/sidebar";
// ตั้งค่าฟอนต์
const inter = Inter({ subsets: ['latin'], variable: "--font-inter" });
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Project Documentation",
  description: "Apple-style documentation platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html 
      lang="th" 
      className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="bg-[#f5f5f7] text-[#1d1d1f] antialiased min-h-full flex ">
        <Sidebar/>
        {children}
      </body>
    </html>
  );
}