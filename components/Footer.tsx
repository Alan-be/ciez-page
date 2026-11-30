import Link from 'next/link';
import { Brand } from './Header';
import { careers } from '@/lib/content';
export function Footer() { return <footer className="footer"><div className="container footer-grid"><div><Brand/><p>Centro de Informática Empresarial Zacapu.<br/>Un mundo de posibilidades.</p></div><div><h3>Encuentra tu camino</h3>{careers.map(c => <Link key={c.slug} href={`/carreras/${c.slug}`}>{c.title}</Link>)}</div><div><h3>Conoce la escuela</h3><Link href="/#nosotros">Acerca de CIEZ</Link><Link href="/#preguntas">Preguntas frecuentes</Link><Link href="/#contacto">Solicitar información</Link></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} CIEZ</span><span>Hecho para tu siguiente paso.</span></div></footer>; }
