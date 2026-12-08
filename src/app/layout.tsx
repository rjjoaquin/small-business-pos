import type { Metadata } from "next";
import { Roboto_Flex } from "next/font/google";
import "./globals.css";

const robotoFlex = Roboto_Flex({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto-flex",
});

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Register",
  description: "Record sales, stock, and today's revenue.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full ${robotoFlex.variable}`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
