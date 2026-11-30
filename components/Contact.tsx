import { contactLink, school } from '@/lib/content';
import { Icon } from './Icon';
export function Contact({ program }: { program?: string }) {
 const href = contactLink(program);
 return <section id="contacto" className="contact section"><div className="container contact-inner"><div><span className="eyebrow">TU SIGUIENTE PASO</span><h2>{program ? `¿Te interesa ${program}?` : 'Tu futuro empieza con una conversación.'}</h2><p>Conoce los horarios, requisitos y opciones disponibles. Encuentra el programa que va contigo.</p></div><div className="contact-action">{href ? <a className="button" href={href}><Icon name="chat"/>Solicitar información</a> : <div className="contact-pending"><Icon name="chat" size={30}/><h3>Estamos preparando nuestro canal de atención</h3><p>Pronto podrás consultar aquí los datos de contacto de CIEZ.</p></div>}{school.address && <p className="contact-address"><strong>Visítanos en Zacapu</strong>{school.address}</p>}{school.email && <a href={`mailto:${school.email}`}>{school.email}</a>}</div></div></section>;
}
