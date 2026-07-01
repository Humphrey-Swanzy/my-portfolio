import type { Metadata } from "next";
import { Alatsi } from "next/font/google";
import "./globals.css";

const alatsi = Alatsi({
  variable: "--font-alatsi",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Humphrey Swanzy Quaicoe | Web Developer & Designer",
  description:
    "Portfolio of Humphrey Swanzy Quaicoe — a web developer and designer building clean, performant web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${alatsi.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
