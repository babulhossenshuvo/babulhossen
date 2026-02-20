import React from 'react';
import type { Metadata } from 'next';
import { Poppins, Inter, Fira_Code } from 'next/font/google';
import Image from 'next/image';
import './globals.css';
import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import data from '@/data/personal.json';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: data.basic.fullName + ' - ' + data.basic.professionalTitle,
  description: data.basic.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} ${firaCode.variable}`} suppressHydrationWarning>
      <body className="antialiased h-full overflow-hidden flex flex-col relative bg-neutral-950 text-slate-300" suppressHydrationWarning>
        {/* Global Fixed Background Image */}
        <div className="fixed inset-0 z-[-2]">
          <Image
            src="/Babul Hossen Shuvo 25.jpg"
            alt="Background"
            fill
            className="object-cover object-[center_20%] opacity-30 mix-blend-luminosity grayscale"
            priority
          />
          {/* Subtle dark overlay so text is readable */}
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/60 via-neutral-950/80 to-neutral-950/95"></div>
        </div>

        {/* Colorful Light Effects Background */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-[-1] opacity-50 mix-blend-screen">
          {/* Abstract Glowing Blurs */}
          <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] rounded-full bg-white/5 blur-[130px] animate-blob" />
          <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-neutral-600/10 blur-[130px] animate-blob animation-delay-2000" />
          <div className="absolute bottom-[-10%] left-[20%] w-[600px] h-[600px] rounded-full bg-neutral-400/10 blur-[130px] animate-blob animation-delay-4000" />
          <div className="absolute bottom-0 right-[-10%] w-[500px] h-[500px] rounded-full bg-white/5 blur-[130px] animate-blob" />

          {/* Subtle Global Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-neutral-950/40 via-transparent to-neutral-950/60 backdrop-blur-[2px]"></div>
        </div>

        <Header />
        <main className="h-full">
          {children}
        </main>
      </body>
    </html>
  );
}
