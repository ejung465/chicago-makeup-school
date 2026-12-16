import type { Metadata } from 'next';
import Stub from '../../../components/Stub';
import { school } from '../../../data/school';
export const metadata: Metadata = { title: 'Visit' };
export default function Contact() {
  return (
    <div className="pg-contact" style={{ display: 'contents' }}>
      <Stub
        title="Visit the studio"
        lede="Interested in the program or a workshop? Get in touch; Admissions is happy to give you a tour and answer questions."
        planned={['Map with the studio entrance and building access notes', 'Tour booking with available times', 'Contact form routed to Admissions', 'Confirmed office hours']}
      >
        <h2>Address</h2>
        <p className="serif addr">{school.address.line1}<br />{school.address.city}</p>
        <p><a href={school.address.mapsUrl} rel="noopener" target="_blank">Get directions</a>. Tours by appointment.</p>
        <h2>Getting here</h2>
        <ul className="tr">
          {school.transit.map((t) => <li key={t.mode}><span className="label">{t.mode}</span> {t.detail}</li>)}
        </ul>
        <h2>Reach us</h2>
        <p><a href={`tel:${school.phone.tel}`}>{school.phone.display}</a> (call or text)<br /><a href={`mailto:${school.email}`}>{school.email}</a><br />Admissions: <a href={`mailto:${school.admissions.email}`}>{school.admissions.email}</a></p>
        <p className="mute">Office hours <span className="tbc">to be confirmed</span></p>
      </Stub>
    </div>
  );
}
