import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sample Receipt Tracker",
  description: "External Study Sample Receipt Tracking",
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