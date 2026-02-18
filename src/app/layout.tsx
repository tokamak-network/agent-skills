import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tokamak Network Agent Skills",
  description:
    "AI agent skills for the Tokamak Network ecosystem. One install covers TON staking, Thanos L2, smart contracts, and more.",
  openGraph: {
    title: "Tokamak Network Agent Skills",
    description:
      "AI agent skills for the Tokamak Network ecosystem. One install covers TON staking, Thanos L2, smart contracts, and more.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
