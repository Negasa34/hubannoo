import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dandeettii-Hubannoo | Student Career Guidance",
  description:
    "Discover your ideal career path with psychometric testing and Ethiopian university department exploration. Your future starts here.",
  keywords: [
    "Dandeettii-Hubannoo",
    "career guidance",
    "psychometric test",
    "Ethiopian universities",
    "student career",
    "department explorer",
  ],
  authors: [{ name: "Dandeettii-Hubannoo Team" }],
  openGraph: {
    title: "Dandeettii-Hubannoo | Student Career Guidance",
    description:
      "Discover your ideal career path with psychometric testing and Ethiopian university department exploration.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased bg-white text-gray-900`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
