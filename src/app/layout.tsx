import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "NK Gents Salon | Al Karama, Dubai — Fresh Cuts & Sharp Looks",
  description:
    "NK Gents Salon in Al Khazna Centre, Shop #13A, Al Karama, Dubai. Haircuts from AED 15, beard styling, facials, head massage, hair spa & grooming combos. Call or WhatsApp +971 54 403 77 27.",
  keywords: [
    "NK Gents Salon",
    "Al Karama Salon",
    "Dubai Barber",
    "Gents Salon Dubai",
    "Al Khazna Centre",
    "Mens Grooming Dubai",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="antialiased selection:bg-[#d4af37]/30 selection:text-[#f6e297]">
        {children}
      </body>
    </html>
  );
}
