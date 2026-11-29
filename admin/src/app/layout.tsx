import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Affidex Global — Talent Bank Admin Console',
  description: 'Vetting Queue, Talent Directory & 72-Hour Employer Shortlist Engine for affidexglobal.com',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
