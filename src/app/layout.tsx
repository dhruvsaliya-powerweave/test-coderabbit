import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Form Submission App",
  description: "A Next.js app for form submission with JSON storage",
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
