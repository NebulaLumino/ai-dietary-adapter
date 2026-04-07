import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Dietary Adapter",
  description: "Adapt any recipe to your dietary needs with AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
