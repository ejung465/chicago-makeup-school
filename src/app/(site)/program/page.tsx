import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import CallSheet from '../../../components/CallSheet';
import CmsImage from '../../../components/CmsImage';
import classPracticeImg from '../../../assets/photos/class-practice.jpeg';
import { program, modules, curriculum, included, type Module } from '../../../data/school';
import { getContent, money } from '../../../lib/content';

export const revalidate = 300;
export const metadata: Metadata = {
  title: 'Program',
  description: 'The 12-week Professional Makeup Career Program: 144 clock hours across Fundamentals, Areas of Concentration, and Business & Marketing.',
};

const order: Module[] = ['fundamentals', 'concentration', 'business', 'exit'];
const barColors: Record<Module, string> = { fundamentals: '#c99a78', concentration: '#b5485a', business: '#8b4a2b', exit: '#16110f' };
const bar = order.map((m) => ({ m, ...modules[m], pct: (modules[m].hours / program.clockHours) * 100 }));
const v = (o: Record<string, string>) => o as CSSProperties;

export default async function ProgramPage() {
  const { session: s, program: p } = await getContent();
  const sheet = [
    { k: 'Program', v: '12 weeks', sub: program.name },
    { k: 'Meets', v: program.daysShort, sub: '3 days a week' },
    { k: 'Day cohort', v: '10a – 2p', sub: 'Tuesday to Thursday' },
    { k: 'Evening cohort', v: '6p – 10p', sub: 'Tuesday to Thursday' },
    { k: 'Clock hours', v: String(program.clockHours), sub: '36 class days × 4 h' },
    { k: 'Credential', v: 'Certificate', sub: 'of Completion' },
    { k: 'Next session', v: `${s.start.weekday} ${s.start.short}`, sub: s.name },
    { k: 'Tuition', v: money(s.tuition), sub: 'Kit & shoot included' },
  ];
  return (
    <div className="pg-program" style={{ display: 'contents' }}>
      <header className="mast">
        <div className="wrap mast__grid">
          <div>
            <h1 className="display mast__title">From brush to business</h1>
            <p className="mast__sub">The 12-week {program.name}: {program.clockHours} clock hours, Tuesday to Thursday. Listed in the school catalog as the {program.catalogName}.</p>
          </div>
          <div className="mast__side">
            <p className="lede">{p.intro}</p>
            <div className="ctas">
              <Link className="btn" href="/enroll">{s.name} dates <span className="arrow">→</span></Link>
              <a className="btn btn--ghost" href="#curriculum">Curriculum</a>
            </div>
          </div>
        </div>
      </header>

      <section className="wrap sheet">
        <CallSheet items={sheet} title="Program sheet" ref_="144 H" />
      </section>

      {/* HOURS BAR */}
      <section className="section">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="display sec-title">How the 144 hours are spent</h2>
          </div>
          <div className="hours" role="img" aria-label="Fundamentals 48 hours, Areas of Concentration 60 hours, Business and Marketing 24 hours, Exit week 12 hours.">
            {bar.map((b) => (
              <span key={b.m} className="hours__seg" style={v({ '--w': `${b.pct}%`, '--c': barColors[b.m] })}>
                <span className="mono">{b.hours} h</span>
              </span>
            ))}
          </div>
          <ol className="mods">
            {bar.map((b) => (
              <li key={b.m} style={v({ '--c': barColors[b.m] })}>
                <p className="mono mods__n">{b.hours} hours</p>
                <h3 className="display mods__t">{b.name}</h3>
                <p>{b.blurb}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CLASS DAY */}
      <section className="section section--ink">
        <div className="wrap day">
          <div>
            <h2 className="display sec-title">A class day</h2>
            <p className="mute measure">{p.classDay}</p>
            <figure className="day__photo">
              {p.classPhoto ? (
                <CmsImage img={p.classPhoto} crop="wide" sizes="(min-width: 60rem) 40vw, 100vw" />
              ) : (
                <Image src={classPracticeImg} sizes="(min-width: 60rem) 40vw, 100vw" alt="A student in gloves works on a classmate at the lit mirrors in the studio." />
              )}
              {p.classCaption && <figcaption>{p.classCaption}</figcaption>}
            </figure>
          </div>
          <ol className="day__steps">
            <li>
              <span className="label">Part one</span>
              <span className="serif day__t">Presentation &amp; demo</span>
              <span className="mute">The instructor presents the technique and demonstrates it.</span>
            </li>
            <li>
              <span className="label">Part two</span>
              <span className="serif day__t">Hands-on practice</span>
              <span className="mute">You work the look yourself while the instructor guides each student.</span>
            </li>
            <li>
              <span className="label">Every day</span>
              <span className="serif day__t">Four hours</span>
              <span className="mute">Day 10:00 AM – 2:00 PM, or Evening 6:00 PM – 10:00 PM. Same curriculum either way.</span>
            </li>
          </ol>
        </div>
      </section>

      {/* FULL CURRICULUM */}
      <section className="section" id="curriculum">
        <div className="wrap curr">
          <div className="curr__head">
            <h2 className="display sec-title">The full curriculum</h2>
            <p className="mute">Taken from the school’s 2027 catalog, grouped by module. Classes meet three days a week, four hours a day, and the order can change from one session to the next.</p>
          </div>
          <div className="curr__body">
            {order.map((m, i) => (
              <details key={m} className="wk" open={i === 0} style={v({ '--c': barColors[m] })}>
                <summary>
                  <span className="wk__sw" aria-hidden="true"></span>
                  <span className="serif wk__t">{modules[m].name}</span>
                  <span className="mono wk__n">{modules[m].hours} h</span>
                  <span className="wk__plus" aria-hidden="true"></span>
                </summary>
                <ul>
                  {curriculum.filter((w) => w.module === m).flatMap((w) => w.classes).map((c) => <li key={c}>{c}</li>)}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* COMPLETION */}
      <section className="section section--paper2">
        <div className="wrap done">
          <div>
            <h2 className="display sec-title">What it takes to graduate</h2>
          </div>
          <dl className="done__list">
            <div>
              <dt className="serif">All required coursework</dt>
              <dd>Complete the program to earn a Certificate of Completion from a school approved under the Illinois Board of Higher Education (IBHE).</dd>
            </div>
            <div>
              <dt className="serif">No more than {program.maxAbsences} absences</dt>
              <dd>A fourth absence without a physician’s note or prior notice may mean finishing in a future term.</dd>
            </div>
            <div>
              <dt className="serif">Show up to exit week</dt>
              <dd>Portfolio shoot and the final class are on the last Thursday of the program.</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* INCLUDED + CTA */}
      <section className="section">
        <div className="wrap incl">
          <div>
            <h2 className="incl__h serif">Included in {money(s.tuition)}</h2>
            <ul className="incl__list">
              {included.map((k) => <li key={k.item}><span className="serif">{k.item}</span><span className="mono">{k.note}</span></li>)}
            </ul>
          </div>
          <div className="incl__cta">
            <p className="display incl__t">{s.name} begins {s.start.long}</p>
            <div className="ctas">
              <Link className="btn" href="/enroll#apply">Apply <span className="arrow">→</span></Link>
              <Link className="btn btn--ghost" href="/enroll#tuition">Tuition &amp; deposit</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
