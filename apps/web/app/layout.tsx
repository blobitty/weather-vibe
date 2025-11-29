import type { Metadata } from "next";
import { Inter, Patrick_Hand } from "next/font/google";
import "./globals.css";
import { TrpcProvider } from "../lib/providers/TrpcProvider";
import { PrivyProvider } from "../lib/providers/PrivyProvider";

const inter = Inter({ subsets: ["latin"] });
const patrickHand = Patrick_Hand({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-patrick-hand",
});

export const metadata: Metadata = {
  title: "Weather Vibe",
  description: "Weather app for outdoor group events",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="">
      <head>
        <link
          href="https://fonts.googleapis.com/icon?family=Material+Icons"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${inter.className} ${patrickHand.variable}`}
        suppressHydrationWarning
      >
        <TrpcProvider>
          <PrivyProvider>{children}</PrivyProvider>
        </TrpcProvider>
      </body>
    </html>
  );
}
