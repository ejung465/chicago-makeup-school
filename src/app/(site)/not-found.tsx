import Link from 'next/link';
export const metadata = { title: 'Not in this preview' };
export default function NotFound() {
  return (
    <header className="mast">
      <div className="wrap">
        <h1 className="display mast__title">This page isn’t in the preview yet</h1>
        <p className="lede">You’re looking at a design preview of the new Chicago Makeup School website. Home, Program and Dates &amp; Enrollment are finished; the rest of the site comes with the full build.</p>
        <div className="ctas">
          <Link className="btn" href="/">Home <span className="arrow">→</span></Link>
          <Link className="btn btn--ghost" href="/program">Program</Link>
          <Link className="btn btn--ghost" href="/enroll">Dates &amp; Enrollment</Link>
        </div>
      </div>
    </header>
  );
}
