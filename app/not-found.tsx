import Link from 'next/link';
export default function NotFound() { return <main id="contenido" className="container not-found"><span className="eyebrow">PÁGINA NO ENCONTRADA</span><h1>Busquemos otro camino.</h1><p>La página que buscas no está disponible.</p><Link href="/" className="button">Volver al inicio</Link></main>; }
