import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mogul Jeopardy",
  description: "Real-time local multiplayer trivia showdown",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
