import Link from 'next/link';
import Wordmark from './Wordmark';
import ShadeLadder from './ShadeLadder';
import InstagramIcon from './InstagramIcon';
import { school, nav, footerNav } from '../data/school';

// "1770 W Berteau Ave, Suite 502" → two tidy lines
const [street, suite] = school.address.line1.split(', ');
const links = [...nav, ...footerNav].map((l) => (l.href === '/disclosures' ? { ...l, label: 'Disclosures' } : l));

export default function Footer() {
  return (
    <footer className="ftr">
      <ShadeLadder compact />
      <div className="wrap ftr__top">
        <div className="ftr__brand">
          <Wordmark inverse size="lg" />
          <p className="serif ftr__line">From brush to business.</p>
          <p className="ftr__small">{school.approval}</p>
        </div>
        <div className="ftr__col">
          <h2 className="ftr__h">Visit</h2>
          <address className="ftr__text">{street}<br />{suite}<br />{school.address.city}</address>
          <p className="ftr__text ftr__muted">Tours by appointment</p>
          <a className="ftr__link" href={school.address.mapsUrl} rel="noopener" target="_blank">Get directions <span aria-hidden="true">→</span></a>
        </div>
        <div className="ftr__col">
          <h2 className="ftr__h">Contact</h2>
          <p className="ftr__row"><a className="ftr__link" href={`tel:${school.phone.tel}`}>{school.phone.display}</a><span className="ftr__muted">call or text</span></p>
          <a className="ftr__link ftr__email" href={`mailto:${school.email}`}>{school.email}</a>
          <a className="ftr__ig" href={school.instagram.url} rel="noopener" target="_blank" aria-label={`Instagram: ${school.instagram.handle}`}>
            <span className="ftr__igbadge" aria-hidden="true"><InstagramIcon size={20} /></span>
            <span className="ftr__ighandle">{school.instagram.handle}</span>
          </a>
        </div>
        <nav className="ftr__col ftr__nav" aria-label="Footer">
          <h2 className="ftr__h">Explore</h2>
          <ul>
            {links.map((l) => <li key={l.href}><Link className="ftr__link" href={l.href}>{l.label}</Link></li>)}
          </ul>
        </nav>
      </div>
      <div className="ftr__bottom">
        <div className="wrap ftr__legal">
          <p>© 2026 {school.legalName}</p>
          <p className="ftr__jpx">
            Design preview by <strong>JPX Software Development Co.</strong> © 2026. Not for reuse. Prepared for
            Chicago Makeup School’s review only; no license is granted to copy, adapt or host this design.
          </p>
        </div>
      </div>
    </footer>
  );
}
