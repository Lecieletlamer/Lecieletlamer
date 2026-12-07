import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lecieletlamer — An independent personal publication",
  description: "A collection of things along the way. Creative work, journeys, collections and photographs.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
