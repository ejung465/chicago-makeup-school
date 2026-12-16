import type { Metadata } from 'next';
import Stub from '../../../components/Stub';
import { school } from '../../../data/school';
export const metadata: Metadata = { title: 'Disclosures & Complaints' };
export default function Disclosures() {
  return (
    <Stub
      title="Disclosures and complaints"
      lede="Required information, kept current and readable."
      planned={['The current Institutional Disclosures table as a readable web table', 'Full complaint and grievance procedure from the 2027 catalog, verbatim', 'Privacy policy, reviewed by the school', 'Date stamp on every legal page']}
    >
      <h2>Raising a concern</h2>
      <p>Talk to your instructor or a school administrator first. If that doesn’t resolve it, email a written grievance to the Director of Education; administration will respond within five business days unless further investigation is needed. If you’re still not satisfied, you can ask the School Owner for a final review.</p>
      <p>Chicago Makeup School LLC<br />{school.address.line1}, {school.address.city}<br />{school.email}, {school.phone.display}</p>
      <h2>Illinois Board of Higher Education</h2>
      <p>If you can’t reach a resolution with the school, you may file a complaint with the IBHE: 1 North Old State Capitol Plaza, Suite 333, Springfield, IL 62701-1377. Phone 217-782-2551. Online: <a href="https://complaints.ibhe.org/" rel="noopener" target="_blank">complaints.ibhe.org</a></p>
    </Stub>
  );
}
