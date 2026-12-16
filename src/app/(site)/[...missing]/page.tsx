import { notFound } from 'next/navigation';
// Any unknown path renders the site's own 404 (inside the site layout).
export default function Missing() {
  notFound();
}
