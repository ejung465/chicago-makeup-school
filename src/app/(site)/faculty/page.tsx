import type { Metadata } from 'next';
import Stub from '../../../components/Stub';
import FacultyList from '../../../components/FacultyList';
import { getContent } from '../../../lib/content';
export const revalidate = 300;
export const metadata: Metadata = { title: 'Faculty' };
export default async function Faculty() {
  const { faculty, session } = await getContent();
  return (
    <Stub
      title="Faculty"
      lede="Each class is taught by seasoned professionals from the Chicago market and beyond."
      planned={['Portrait for each instructor', 'Bios supplied by the school', `Which instructors teach each week of the ${session.name} term`, 'Instagram links per artist']}
    >
      <p className="mute">Names and specialties as listed on the current site. <span className="tbc">{session.name} roster</span></p>
      <FacultyList people={faculty} />
    </Stub>
  );
}
