import type { Metadata } from "next";
import { Inter, Noto_Sans_Ethiopic } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoEthiopic = Noto_Sans_Ethiopic({
  variable: "--font-ethiopic",
  subsets: ["ethiopic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dandeettii-Hubannoo | Student Career Guidance",
  description:
    "Discover your ideal career path through psychometric testing and Ethiopian university department exploration. Your future starts here.",
  keywords: [
    "Dandeettii-Hubannoo",
    "career guidance",
    "psychometric test",
    "Ethiopian universities",
    "student career",
    "department explorer",
    "RIASEC",
  ],
  authors: [{ name: "Dandeettii-Hubannoo Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${notoEthiopic.variable} antialiased bg-white text-gray-900`}
        style={{ fontFamily: "var(--font-inter), var(--font-ethiopic), system-ui, sans-serif" }}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
