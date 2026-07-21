import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";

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
    <html lang="en">
      <body className="bg-neutral-950 text-white antialiased">
        <Nav />
        <main>{children}</main>
      </body>
    </html>
  );
}
