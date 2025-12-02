import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AMLStarter AI - India\'s First AI-Powered AML/KYC Learning Platform',
  description: 'Master AML/KYC compliance with 8 AI-powered tools: AI Tutor, Transaction Monitoring Simulator, Case Generator, Resume Optimizer, Job Matcher, Interview Bot, Study Planner, and SAR Writer. Built for Indian professionals.',
  keywords: [
    'AML',
    'KYC',
    'Anti-Money Laundering',
    'Know Your Customer',
    'Compliance',
    'Transaction Monitoring',
    'AI Learning',
    'CAMS',
    'ACAMS',
    'India',
  ],
  authors: [{ name: 'AMLStarter AI' }],
  creator: 'AMLStarter AI',
  publisher: 'AMLStarter AI',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://amlstarter.ai',
    title: 'AMLStarter AI - AI-Powered AML/KYC Learning Platform',
    description: 'India\'s first AI-powered AML/KYC learning platform with 8 intelligent tools for compliance professionals.',
    siteName: 'AMLStarter AI',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AMLStarter AI - AI-Powered AML/KYC Learning Platform',
    description: 'Master AML/KYC compliance with 8 AI-powered tools built for Indian professionals.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={inter.className}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
