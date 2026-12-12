import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import TanStackProvider from "@/components/Providers/TanStackProvider";
import Header from "@/components/Header/Header";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rental Car",
  description:
    "A car rental web application built with Next.js, TypeScript, and modern frontend technologies. Browse available vehicles, explore details, and find the perfect car for your journey.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={manrope.variable}>
        <TanStackProvider>
          <Header />
          {children}
          <Toaster position="top-right" />
        </TanStackProvider>
      </body>
    </html>
  );
}
