import type { Metadata } from 'next';
import './globals.css';
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--font-montserrat' });

export const metadata: Metadata = {
  title: 'Explore the Wild',
  description: 'Showcasing breathtaking wildlife photography from around the world.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
