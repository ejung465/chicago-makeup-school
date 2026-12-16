import { Fragment } from 'react';
import type { Metadata } from 'next';
import Stub from '../../../components/Stub';
import { school } from '../../../data/school';
export const metadata: Metadata = { title: 'Privacy Policy' };
// Policy text carried over verbatim from the school's current site (/privacy-policy).
const sections = [
  ['1. Information Collection', 'We collect personal information from you when you enroll in our program or interact with our website. This may include your name, contact details, date of birth, educational background, and any other information necessary for your enrollment and participation in our courses.'],
  ['2. Use of Information', 'We use the information you provide to process your enrollment, communicate with you regarding your studies, and provide you with the best educational experience possible. We may also use your information to send you relevant updates, newsletters, or promotional materials related to our school and its offerings. You have the option to opt-out of receiving such communications at any time.'],
  ['3. Information Sharing', 'We do not sell, trade, or rent your personal information to third parties. However, we may share your information with trusted third-party service providers who assist us in operating our school and delivering our services. These providers are obligated to keep your information confidential and are prohibited from using it for any other purpose.'],
  ['4. Data Security', 'We take appropriate measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. We use industry-standard security protocols and regularly update our systems to ensure the safety of your data.'],
  ['5. Retention of Information', 'We retain your personal information for as long as necessary to fulfill the purposes outlined in this privacy policy unless a longer retention period is required or permitted by law.'],
  ['6. Your Rights', 'You have the right to access, update, or delete your personal information held by us. If you wish to exercise any of these rights or have any concerns about the use of your data, please contact us using the information provided below.'],
  ['7. Changes to the Privacy Policy', 'We reserve the right to modify or update this privacy policy at any time. Any changes will be effective immediately upon posting the revised policy on our website. We encourage you to review this policy periodically to stay informed about how we protect your privacy.'],
];
export default function Privacy() {
  return (
    <Stub
      title="Privacy Policy"
      lede="How Chicago Makeup School collects, uses and protects your information."
      planned={['The policy reviewed and updated by the school', 'A last-updated date', 'Cookie and analytics details for the new site']}
    >
      <p>At Chicago Make Up School, we value your privacy and are committed to protecting your personal information. This privacy policy outlines how we collect, use, and safeguard the information you provide to us. Please take a moment to review this policy to understand how we handle your data.</p>
      {sections.map(([h, t]) => (<Fragment key={h}><h2>{h}</h2><p>{t}</p></Fragment>))}
      <p>If you have any questions, concerns, or requests regarding our privacy policy or the handling of your personal information, please contact us at <a href={`mailto:${school.email}`}>{school.email}</a>.</p>
    </Stub>
  );
}
