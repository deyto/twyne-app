import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Twyne",
  description: "Where local connections flourish.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
