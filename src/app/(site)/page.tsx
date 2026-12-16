import Image from 'next/image';
import Link from 'next/link';
import CallSheet from '../../components/CallSheet';
import FacultyList from '../../components/FacultyList';
import CmsImage from '../../components/CmsImage';
import graduates from '../../assets/photos/graduates.jpeg';
import { school, program, included } from '../../data/school';
import { getContent, money } from '../../lib/content';

export const revalidate = 300;

export default async function Home() {
  const { session: s, home, faculty } = await getContent();
  const sheet = [
    { k: 'Session', v: s.name, sub: 'Admissions open' },
    { k: 'First call', v: `${s.start.weekday} ${s.start.short}`, sub: s.year },
    { k: 'Wrap', v: `${s.end.weekday} ${s.end.short}` },
    { k: 'Days', v: program.daysShort, sub: `${program.weeks} weeks` },
    { k: 'Day cohort', v: '10a – 2p', sub: '4 hours' },
    { k: 'Evening cohort', v: '6p – 10p', sub: 'Keep your day job' },
    { k: 'Clock hours', v: String(program.clockHours), sub: '36 days × 4 hours' },
    { k: 'Tuition', v: money(s.tuition), sub: 'Pro kit included' },
  ];
  const featured = faculty.filter((f) => f.featured);
  return (
    <div className="pg-home" style={{ display: 'contents' }}>
      {/* HERO */}
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <Link className="status" href="/enroll">
              <span className="status__dot" aria-hidden="true"></span>
              <span className="status__text"><strong>{s.name} admissions are open.</strong> Classes start {s.start.short}.</span>
              <span className="status__arrow" aria-hidden="true">→</span>
            </Link>
            <h1 className="display hero__title">Go pro<br />in <em>twelve</em><br />weeks.</h1>
            <p className="lede">{home.heroIntro}</p>
            <div className="ctas">
              <Link className="btn" href="/enroll">Dates &amp; enrollment <span className="arrow">→</span></Link>
              <a className="btn btn--ghost" href={`sms:${school.phone.tel}`}>Text admissions</a>
            </div>
            <p className="hero__note mono">{s.start.short} to {s.end.short}, {s.end.year}. Day and Evening.</p>
          </div>
          <figure className="hero__art">
            {home.heroPhoto ? (
              <>
                <CmsImage img={home.heroPhoto} crop="portrait" sizes="(min-width: 60rem) 48vw, 100vw" priority />
                {home.heroCaption && <figcaption className="hero__cap">{home.heroCaption}</figcaption>}
              </>
            ) : (
              <>
                <div className="hero__ph" role="img" aria-label="Space for the school's new hero photo">
                  <span className="mono">New hero photo</span>
                  <span className="hero__ph-sub">From the school’s own photos</span>
                </div>
                <figcaption className="hero__cap"><span className="tbc">school to supply</span> Current studio or student-work photo, matched to the Instagram look.</figcaption>
              </>
            )}
          </figure>
        </div>
      </section>

      {/* CALL SHEET */}
      <section className="wrap sheet" aria-label={`${s.name} at a glance`}>
        <CallSheet items={sheet} title={`Call sheet: ${program.name}`} ref_={s.ref} />
      </section>

      {/* MANIFESTO */}
      <section className="section">
        <div className="wrap mani">
          <p className="display mani__quote">{home.quote}</p>
          <div className="mani__body">
            <figure className="mani__photo">
              {home.storyPhoto ? (
                <CmsImage img={home.storyPhoto} crop="landscape" sizes="(min-width: 60rem) 50vw, 100vw" />
              ) : (
                <Image src={graduates} sizes="(min-width: 60rem) 50vw, 100vw" alt="A graduating class sits together in the studio lounge, each holding a framed certificate." />
              )}
              {home.storyCaption && <figcaption>{home.storyCaption}</figcaption>}
            </figure>
            <div className="mani__text">
              <p>{home.story}</p>
              {home.tagline && <p className="mute">{home.tagline}</p>}
              <Link className="btn btn--ghost" href="/program">About the program <span className="arrow">→</span></Link>
            </div>
          </div>
        </div>
      </section>

      {/* CURRICULUM */}
      <section className="section section--paper2" id="curriculum">
        <div className="wrap curr">
          <div className="sec-head">
            <h2 className="display sec-title">The full curriculum</h2>
            <p className="measure mute">{program.weeks} weeks and {program.clockHours} clock hours, from the fundamentals through every corner of the industry to the business of getting booked.</p>
          </div>
          <p className="more"><Link href="/program#curriculum">See the full curriculum <span className="serif"><em>→</em></span></Link></p>
        </div>
      </section>

      {/* FACULTY */}
      <section className="section">
        <div className="wrap fac">
          <div className="sec-head">
            <h2 className="display sec-title">Taught by working artists</h2>
            <p className="measure mute">Union film and TV artists, the Lyric Opera’s wig and makeup crew, network broadcast, bridal and editorial, plus an attorney for contracts and a tax specialist for freelancers.</p>
          </div>
          <FacultyList people={featured} />
          <p className="mute fac__hint">Tap a name to read their bio.</p>
          <p className="more"><Link href="/faculty">All {faculty.length} instructors <span className="serif"><em>→</em></span></Link> <span className="tbc">{s.name} roster</span></p>
        </div>
      </section>

      {/* INCLUDED */}
      <section className="section section--ink">
        <div className="wrap kit">
          <div className="kit__head">
            <h2 className="display sec-title">{money(s.tuition)}, kit included</h2>
            <p className="mute measure">One price for the program. A {money(s.deposit)} deposit is due with your enrollment forms and comes off the total. Payment plans are available.</p>
            <Link className="btn btn--paper" href="/enroll#tuition">Tuition, plainly <span className="arrow">→</span></Link>
          </div>
          <ul className="kit__list">
            {included.map((k) => (
              <li key={k.item}>
                <span className="serif kit__item">{k.item}</span>
                <span className="mono kit__note">{k.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* STUDENT WORK placeholder */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="display sec-title">The portfolio you leave with</h2>
            <p className="measure mute">Exit week ends with a portfolio shoot with professional models, and your headshots.</p>
            <p className="measure"><span className="tbc">school to supply</span> Student portfolio photos from the school.</p>
          </div>
          <div className="contact-sheet">
            {['Portfolio shoot', 'Headshot', 'Portfolio shoot'].map((n, i) => (
              <figure className="frame" key={i}>
                <div className="frame__img"><span className="mono">Student work</span></div>
                <figcaption className="mono">{n}</figcaption>
              </figure>
            ))}
          </div>
          <p className="more"><a href={school.instagram.url} rel="noopener" target="_blank">More on Instagram {school.instagram.handle} <span className="serif"><em>→</em></span></a></p>
        </div>
      </section>

      {/* PLAIN PRINT */}
      <section className="section section--paper2">
        <div className="wrap plain">
          <div>
            <h2 className="display sec-title">Before you decide</h2>
          </div>
          <dl className="plain__list">
            <div><dt className="serif">Approved under the IBHE.</dt><dd>{school.approval} It is not accredited by a US Department of Education-recognized accreditor.</dd></div>
            <div><dt className="serif">You earn a Certificate of Completion.</dt><dd>Complete the program and you graduate with the school’s {program.credential}.</dd></div>
            <div><dt className="serif">There’s no financial aid.</dt><dd>Payment plans are available through Partial.ly.</dd></div>
            <div><dt className="serif">Support after you graduate.</dt><dd>Post-school mentorship, alumni support and industry access. The school publishes its outcomes every year; <Link href="/enroll#outcomes">see the latest figures</Link>.</dd></div>
          </dl>
        </div>
      </section>

      {/* VISIT */}
      <section className="section">
        <div className="wrap visit">
          <div>
            <h2 className="display sec-title">Visit the studio</h2>
            <address className="serif visit__addr">{school.address.line1}<br />{school.address.city}</address>
            <p className="mute">
              Tours by appointment.{' '}
              {s.openHouse ? <>Open House: {s.openHouse}</> : <>Open House dates <span className="tbc">to be confirmed</span></>}
            </p>
            <div className="ctas">
              <a className="btn" href={`mailto:${school.email}?subject=Tour%20request`}>Book a tour <span className="arrow">→</span></a>
              <a className="btn btn--ghost" href={school.address.mapsUrl} rel="noopener" target="_blank">Directions</a>
            </div>
          </div>
          <ul className="visit__transit">
            {school.transit.map((t) => (
              <li key={t.mode}><span className="label">{t.mode}</span><span>{t.detail}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* CLOSE */}
      <section className="close">
        <div className="wrap close__inner">
          <p className="label">{s.name}, Tuesday to Thursday, Day or Evening</p>
          <p className="display close__title">Your first call is<br /><em>{s.start.noYear}.</em></p>
          <div className="ctas">
            <Link className="btn btn--paper" href="/enroll#apply">Start your application <span className="arrow">→</span></Link>
            <a className="btn btn--ghost close__ghost" href={`tel:${school.phone.tel}`}>Call {school.phone.display}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
