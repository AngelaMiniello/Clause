import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Clause — Your reading life",
  description:
    "Track your books, keep reading notes, and discover your next favorite.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=satoshi@700&display=swap"
        />
      </head>
      <body>
        <div className="min-h-screen has-[.book-detail]:bg-[#c7cd94]">
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
