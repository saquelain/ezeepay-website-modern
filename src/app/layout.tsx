import type { Metadata } from "next";
import { Anek_Devanagari, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  style: ["normal", "italic"],
  subsets: ["latin", "latin-ext"],
});

const anek = Anek_Devanagari({
  variable: "--font-anek",
  subsets: ["devanagari"],
});

export const metadata: Metadata = {
  title: "EzeePay | Banking for the new भारत",
  description:
    "Aadhaar banking services, recharge and utility bill payments, neo banking and insurance with EzeePay.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${anek.variable} antialiased`}
    >
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
