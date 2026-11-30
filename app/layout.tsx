import type { Metadata } from 'next';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import './globals.css';
export const metadata: Metadata = { title: { default: 'CIEZ | Aprende. Crece. Transforma.', template: '%s | CIEZ' }, description: 'Encuentra tu próximo camino en CIEZ: computación, inglés, asistente educativo y cultora de belleza.', icons: { icon: '/logo-ciez.png' }, openGraph: { locale: 'es_MX', type: 'website', siteName: 'CIEZ' } };
export default function RootLayout({ children }: { children: React.ReactNode }) { return <html lang="es"><body><Header/>{children}<Footer/></body></html>; }
