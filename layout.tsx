import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Price Action Lab', description: 'Learn forex price action through historical chart replay.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
