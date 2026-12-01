import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Iron Path is shutting down",
  description: "Iron Path, the Old School RuneScape iron-account progress journal, is shutting down.",
  robots: { index: false, follow: false }
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#121413"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
