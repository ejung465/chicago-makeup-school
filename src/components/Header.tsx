'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Wordmark from './Wordmark';
import InstagramIcon from './InstagramIcon';
import { nav, school } from '../data/school';

export default function Header({ season, sessionName, startLong }: { season: string; sessionName: string; startLong: string }) {
  const path = (usePathname() || '/').replace(/\/$/, '') || '/';
  const [open, setOpen] = useState(false);
  const hdr = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && hdr.current && menu.current) menu.current.style.top = `${hdr.current.getBoundingClientRect().bottom}px`;
    document.documentElement.classList.toggle('menu-open', open);
  }, [open]);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const cur = (href: string) => (path === href ? 'page' : undefined);
  return (
    <header className="hdr" ref={hdr}>
      <div className="hdr__bar wrap">
        <Link href="/" className="hdr__home" aria-label="Chicago Makeup School, home"><Wordmark /></Link>
        <nav className="hdr__nav" aria-label="Primary">
          <ul>
            {nav.map((l) => (
              <li key={l.href}><Link href={l.href} aria-current={cur(l.href)}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="hdr__actions">
          <a className="hdr__ig" href={school.instagram.url} rel="noopener" target="_blank" aria-label={`Instagram: ${school.instagram.handle}`}>
            <InstagramIcon size={18} />
          </a>
          <Link className="btn hdr__cta" href="/enroll#apply"><span>Apply<span className="hdr__cta-long">&nbsp;for {season}</span></span><span className="arrow">→</span></Link>
        </div>
        <button className="hdr__toggle" type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
          <span className="visually-hidden">Menu</span>
          <span className="hdr__burger" aria-hidden="true"><i></i><i></i></span>
        </button>
      </div>

      <div className="menu" id="menu" hidden={!open} ref={menu}>
        <div className="wrap menu__inner">
          <p className="label menu__meta">{sessionName} begins {startLong}</p>
          <ul className="menu__list">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={cur(l.href)} onClick={() => setOpen(false)}>
                  <span className="display">{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link className="btn menu__cta" href="/enroll#apply" onClick={() => setOpen(false)}>Start your application <span className="arrow">→</span></Link>
          <a className="menu__ig" href={school.instagram.url} rel="noopener" target="_blank">
            <span className="menu__igbadge"><InstagramIcon size={20} /></span>
            <span>Follow {school.instagram.handle}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
