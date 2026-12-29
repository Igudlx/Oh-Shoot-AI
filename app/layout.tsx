import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'Oh Shoot AI — The most oh-shoot AI ever', description: 'A deeply unserious AI. Powered by Gemini. Fueled by Oh Shoot.', applicationName: 'Oh Shoot AI' };
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0b0b10' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
