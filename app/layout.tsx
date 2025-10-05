import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wit-Wrench - Connect with Certified Mechanics",
  description: "Get expert automotive help from certified technicians or use our AI assistant for simple car issues and pro tips.",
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
