import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Profile Page - Random User',
  description: 'A dynamically generated user profile page using the randomuser.me API.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className="bg-white dark:bg-gray-950 scheme-light dark:scheme-dark" lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}