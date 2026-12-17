import type { Metadata } from "next";
import { Header } from "@/components/Header/Header";
import { SmoothScroll } from "@/components/SmoothScroll/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Spark Digital",
  description: "Minimalist Swiss editorial agency.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <div className="pageGridOverlay" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="pageGridCol" />
          ))}
        </div>
        <Header />
        {children}
      </body>
    </html>
  );
}
