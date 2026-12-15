import type { Metadata } from "next";
import "./app.css";

export const metadata: Metadata = {
  title: "Trương Lê Gia Ân | Full-Stack Developer",
  description:
    "Portfolio of Trương Lê Gia Ân, a full-stack developer building thoughtful web and commerce experiences.",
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
