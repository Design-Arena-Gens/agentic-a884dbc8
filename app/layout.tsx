import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Learnnova - Your Smart Study Companion",
  description: "AI-powered personal assistant for students",
  manifest: "/manifest.json",
  themeColor: "#1E3A5F",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="antialiased bg-primary-dark text-white">
        {children}
      </body>
    </html>
  );
}
