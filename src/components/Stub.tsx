import Link from 'next/link';
import type { ReactNode } from 'react';
// Shared frame for pages that are outlined, not finished, in this design preview.
const finished = [
  { href: '/', label: 'Home' },
  { href: '/program', label: 'Program' },
  { href: '/enroll', label: 'Dates & Enrollment' },
];
export default function Stub({ title, lede, planned, children }: { title: ReactNode; lede?: string; planned: string[]; children: ReactNode }) {
  return (
    <>
      <header className="mast">
        <div className="wrap">
          <h1 className="display mast__title">{title}</h1>
          {lede && <p className="lede">{lede}</p>}
        </div>
      </header>
      <section className="wrap demo" aria-labelledby="demo-h">
        <div className="demo__card">
          <p className="demo__tag mono">Design preview</p>
          <h2 id="demo-h" className="serif demo__h">This page is part of the full site</h2>
          <p className="demo__p">
            You’re looking at a preview of the new Chicago Makeup School website. Home, Program and Dates &amp; Enrollment
            are finished. This page is outlined with the school’s current information; the full version will include:
          </p>
          <ul className="demo__list">{planned.map((p) => <li key={p}>{p}</li>)}</ul>
          <div className="demo__links">
            <span className="demo__lk">See the finished pages:</span>
            {finished.map((f) => <Link key={f.href} href={f.href}>{f.label}</Link>)}
          </div>
        </div>
      </section>
      <section className="section stub-sec">
        <div className="wrap stub__body">{children}</div>
      </section>
    </>
  );
}
