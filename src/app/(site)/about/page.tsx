import type { Metadata } from 'next';
import Stub from '../../../components/Stub';
import { school } from '../../../data/school';
export const metadata: Metadata = { title: 'About' };
export default function About() {
  return (
    <Stub
      title="Founded and taught by working artists"
      lede="Chicago Makeup School is where artists come to build real skills, find their style, and start a career they’re excited about."
      planned={['Studio photography and a short tour video', 'Founder story with portrait', 'Partner brands and student discounts', 'Graduate stories, with permission']}
    >
      <h2>Meet the owner: Nini Jenkins</h2>
      <p>
        A makeup artist, entrepreneur and educator, and a proud member of IATSE Local 476. Originally from Georgia,
        Nini came to Chicago with a dream, a passion and the determination to build a new life. As an educator and
        working artist she saw that the city needed a school that taught not only the fundamentals but everything it
        takes to work as a freelance makeup artist, and opened Chicago Makeup School to do it.
      </p>
      <h2>Approved under the IBHE</h2>
      <p>{school.approval} Students who complete the program earn a Certificate of Completion. Chicago Makeup School is not accredited by a US Department of Education-recognized accrediting body.</p>
    </Stub>
  );
}
