import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const comicRelief = localFont({
  src: [
    {
      path: "./fonts/comic-relief-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/comic-relief-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-comic-relief",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Comment Protocol – A Universal Comment Layer for the Universe",
  description:
    "Comment Protocol landing with Privy authentication, deployable on Vercel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${comicRelief.variable} ${geistMono.variable}`}>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
