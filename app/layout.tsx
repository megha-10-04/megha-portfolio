import type { Metadata } from "next";
import { Antonio, Big_Shoulders, Geist, Geist_Mono, Roboto_Flex } from "next/font/google";
import CosmicBackground from "@/components/CosmicBackground";
import "./globals.css";

const robotoFlex = Roboto_Flex({
  variable: "--font-roboto-flex",
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
});

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
});
const antonio = Antonio({
  variable: "--font-antonio",
  subsets: ["latin"],
});
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Megha — Creative Technologist",
  description: "Personal portfolio of Megha — Creative Technologist, Developer & Designer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${antonio.variable} ${geist.variable} ${geistMono.variable} ${robotoFlex.variable} h-full antialiased dark`}
    >
      <body className="relative isolate min-h-full bg-[#020306] text-[#f2f4f8] overflow-x-clip font-sans">
        <CosmicBackground />
        {children}
      </body>
    </html>
  );
}
