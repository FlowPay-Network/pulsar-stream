import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PulsarStream Dashboard",
  description: "Real-time streaming payments on Stellar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
