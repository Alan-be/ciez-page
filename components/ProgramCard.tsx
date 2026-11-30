import Link from 'next/link';
import { type Career } from '@/lib/content';
import { Icon } from './Icon';
import type { CSSProperties } from 'react';
export function ProgramCard({ career: c }: { career: Career }) { return <Link className="program-card" href={`/carreras/${c.slug}`} style={{ '--accent': c.color, '--soft': c.soft } as CSSProperties}><div className={`program-art art-${c.icon}`} aria-hidden="true"><div className="art-orbit"/><div className="art-symbol"><Icon name={c.icon} size={72}/></div><span className="art-label">{c.category}</span></div><div className="program-copy"><span className="eyebrow">{c.category}</span><h3>{c.title}</h3><p>{c.description}</p><span className="text-link">Conoce el programa <span className="link-plus" aria-hidden="true">+</span></span></div></Link>; }
