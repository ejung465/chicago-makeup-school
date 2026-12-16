import type { Metadata } from 'next';
import Stub from '../../../components/Stub';
export const metadata: Metadata = { title: '2027 Catalog' };
export default function Catalog() {
  return (
    <Stub
      title="2027 school catalog"
      lede="One catalog, one link, always the current year."
      planned={['One clear link to the current catalog, updated each year', 'The catalog’s key pages also published as web pages (readable on phones and by screen readers)', 'Academic calendar as text, not an image', 'Last-updated date on every policy page']}
    >
      <h2>What’s inside</h2>
      <p>Program description and curriculum, tuition and fees, admissions requirements, cancellation, withdrawal and refund procedures, session transfers, hardship withdrawal, notices, the student grievance procedure, standards of conduct and the institutional disclosures table.</p>
      <p><span className="btn btn--ghost" aria-disabled="true">Download the 2027 catalog (PDF)</span> <span className="tbc">link to be connected</span></p>
    </Stub>
  );
}
