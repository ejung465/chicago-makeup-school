import Link from 'next/link';
import { school } from '../data/school';
export default function ActionBar() {
  return (
    <div className="abar">
      <a className="abar__text" href={`sms:${school.phone.tel}`}>
        <span className="label">Text admissions</span>
        <span className="mono">{school.phone.display}</span>
      </a>
      <Link className="abar__apply" href="/enroll#apply">Apply <span className="arrow">→</span></Link>
    </div>
  );
}
