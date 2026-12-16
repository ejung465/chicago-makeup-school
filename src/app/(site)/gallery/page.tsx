import type { Metadata } from 'next';
import Stub from '../../../components/Stub';
import { school } from '../../../data/school';
export const metadata: Metadata = { title: 'Student Work' };
const looks = ['Bridal', 'Red carpet', 'Editorial', 'Runway', 'TV & film', 'Period', 'Stage', 'Basic SFX', 'Deep skin tones', 'Gender-affirming', 'Men’s grooming', 'Beauty over 50'];
export default function Gallery() {
  return (
    <div className="pg-gallery" style={{ display: 'contents' }}>
      <Stub
        title="Student work"
        lede="Graduates’ portfolio shoots, organized by the looks taught in the program."
        planned={['Portfolio-shoot photography from recent cohorts (with model releases)', 'Filter by look: bridal, editorial, SFX, period…', 'Credit line per artist, linking to their Instagram', 'Lightweight, lazy-loaded images for phones']}
      >
        <div className="grid">
          {looks.map((l) => (
            <figure key={l}>
              <div className="ph"><span className="mono">Photo to be supplied</span></div>
              <figcaption>{l}</figcaption>
            </figure>
          ))}
        </div>
        <p className="more"><a href={school.instagram.url} rel="noopener" target="_blank">Follow {school.instagram.handle} <span className="serif"><em>→</em></span></a></p>
      </Stub>
    </div>
  );
}
