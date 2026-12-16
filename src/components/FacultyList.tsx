// Design preview by JPX Software Development Co. (c) 2026. Not for reuse.
// Instructors as tappable rows: tap a name to open their headshot and short bio.
// Headshots and bios come from the editor; until then each row shows a labelled placeholder.
import type { Person } from '../lib/content';
import CmsImage from './CmsImage';

const initials = (n: string) => n.split(' ').map((w) => w[0]).join('').slice(0, 3);

export default function FacultyList({ people }: { people: Person[] }) {
  return (
    <ol className="fl">
      {people.map((p) => (
        <li key={p.name}>
          <details className="fl__item">
            <summary>
              {p.headshot ? (
                <span className="fl__ph fl__ph--img" aria-hidden="true"><CmsImage img={p.headshot} crop="square" sizes="3.25rem" /></span>
              ) : (
                <span className="fl__ph" aria-hidden="true">{initials(p.name)}</span>
              )}
              <span className="fl__id">
                <span className="serif fl__name">{p.name}</span>
                <span className="fl__role">{p.role}</span>
                <span className="mono fl__credit">{p.credit}</span>
              </span>
              <span className="fl__plus" aria-hidden="true"></span>
            </summary>
            <div className="fl__bio">
              {p.headshot ? (
                <div className="fl__shot fl__shot--img"><CmsImage img={p.headshot} crop="portrait" sizes="8rem" /></div>
              ) : (
                <div className="fl__shot" role="img" aria-label={`Space for ${p.name}'s headshot`}>
                  <span className="mono">Headshot</span>
                </div>
              )}
              <div>
                {p.bio ? (
                  p.bio.split(/\n{2,}/).map((para, i) => <p key={i}>{para}</p>)
                ) : (
                  <p className="mute"><span className="tbc">school to supply</span> A short bio for {p.name.split(' ')[0]}: background, credits and what they teach.</p>
                )}
              </div>
            </div>
          </details>
        </li>
      ))}
    </ol>
  );
}
