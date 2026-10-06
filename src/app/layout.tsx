import type { Metadata } from 'next';
import { Outfit, Geist_Mono } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: {
    default: "Dammy's Daycare | Early Learning & Childcare in London, ON",
    template: "%s | Dammy's Daycare",
  },
  description:
    "Where Safety, Learning, and Fun Come Together. Dedicated licensed childcare in London, Ontario for infants, toddlers, and preschoolers.",
  keywords: [
    "Dammy's Daycare",
    "Daycare London Ontario",
    "Childcare London ON",
    "Early Childhood Education",
    "Infant Care",
    "Toddler Program",
    "Preschool London ON",
  ],
  authors: [{ name: "Dammy's Daycare" }],
  openGraph: {
    title: "Dammy's Daycare | Early Learning & Childcare in London, ON",
    description:
      "Where Safety, Learning, and Fun Come Together. Nurturing young minds in a safe, loving environment.",
    type: "website",
    locale: "en_CA",
    siteName: "Dammy's Daycare",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} ${geistMono.variable} antialiased`}
      >
        <div id="root" className="">
          <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-yellow-200 selection:text-gray-900">
            <Header />
            <main className="flex-grow pt-[88px]">
              {children}
            </main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
