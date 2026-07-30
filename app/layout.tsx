import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import ScrollRail from "@/components/ScrollRail";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "Shourya Kataria | Portfolio",
  description:
    "Aspiring Aerospace Engineer & Self-Taught Developer based in Hong Kong.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={spaceGrotesk.variable}>
      <body className="bg-neutral-950 font-[family-name:var(--font-display)] text-white antialiased">
        <Nav />
        <ScrollRail />
        <main>{children}</main>
      </body>
    </html>
  );
}
