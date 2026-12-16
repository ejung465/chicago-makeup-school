import type { Metadata } from 'next';
import Stub from '../../../components/Stub';
import { school } from '../../../data/school';
export const metadata: Metadata = { title: 'Workshops' };
export default function Workshops() {
  return (
    <Stub
      title="Workshops"
      lede="Shorter classes for people who aren’t ready for the full program, or want one skill."
      planned={['Workshop cards with date, time, price and seats', 'Online ticket checkout', 'Email sign-up for new dates', 'Past workshops archive']}
    >
      <p>No workshops are scheduled right now. New dates will be announced to the email list and on Instagram. <span className="tbc">2027 dates</span></p>
      <p><a href={`mailto:${school.email}?subject=Workshop%20updates`}>Ask to be told about new workshops</a> or follow <a href={school.instagram.url} rel="noopener" target="_blank">{school.instagram.handle}</a>.</p>
    </Stub>
  );
}
