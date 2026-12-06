import type { Metadata } from "next";
import { orbitron, poppins } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Christian Tabanao",
  description:
    "Constantly learning and improving my craft one step at a time. Passionate about technology, creativity, and building meaningful digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${orbitron.variable}`}>
      <body className={`${poppins.className} min-h-svh bg-[#FAFAF7] text-[#161618] antialiased`}>
        {children}
      </body>
    </html>
  );
}
