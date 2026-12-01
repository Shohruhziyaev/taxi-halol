import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TAXI HALOL — Haydovchilar uchun ishonchli taksopark',
  description: 'TAXI HALOL taksoparkiga 1% komissiya bilan ulaning. Toshkentdagi haydovchilar uchun qulay xizmat.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uz"><body>{children}</body></html>;
}
