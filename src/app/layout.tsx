import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muhammad Aalim Baba | AI Agent Developer",
  description:
    "AI-native portfolio for Muhammad Aalim Baba featuring evidence-grounded assistant workflows and verified engineering projects.",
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
