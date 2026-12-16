import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import EnrollSync from '../../../components/EnrollSync';
import { school, program, tuition, requirements, refundSchedule, outcomes } from '../../../data/school';
import { getContent, money } from '../../../lib/content';

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const { session: s } = await getContent();
  return {
    title: 'Dates & Enrollment',
    description: `${s.name} admissions: Day and Evening programs begin ${s.start.long}. Tuition, deposit, requirements and how to apply.`,
  };
}

const faq = [
  { q: 'Do I need makeup experience?', a: 'No. There are no course prerequisites. The program starts at the fundamentals and is open to complete beginners as well as working artists who want to go further.' },
  { q: 'Is there financial aid?', a: `No, the school doesn’t offer financial aid. Monthly payment plans are available through ${tuition.planProvider} for an added fee.` },
  { q: 'What do I earn?', a: 'A Certificate of Completion. Chicago Makeup School is approved under the Illinois Board of Higher Education (IBHE).' },
  { q: 'What if I miss a class?', a: `You can miss up to ${program.maxAbsences} days. A fourth absence without a physician’s note or prior notice may mean finishing the program in a future term.` },
  { q: 'Can I move to a later session?', a: 'You can ask to transfer to a future session, subject to space and school approval. Approved transfers carry a $500 transfer fee, plus any difference if tuition has gone up.' },
  { q: 'Can I see the school first?', a: `Yes. Tours are by appointment: email ${school.email} or text ${school.phone.display}.` },
  { q: 'Where is the full catalog?', a: 'The 2027 catalog covers every policy on this page in full. A link will sit on the Catalog page.' },
];

const numWord = ['no', 'one', 'two', 'three', 'four', 'five'];

export default async function Enroll() {
  const { session: s } = await getContent();
  const off = s.weeks.find((w) => w.off);
  const last = s.weeks.length;

  let termNote: React.ReactNode;
  if (s.weeksOff === 0) {
    termNote = <>Classes meet Tuesday, Wednesday and Thursday, every week of the term.</>;
  } else if (off && s.weeksOff === 1) {
    termNote = (
      <>Classes meet Tuesday, Wednesday and Thursday. The term covers {s.calWeeks} calendar weeks for {program.weeks} weeks of class, with no classes in week {off.i} ({off.from} – {off.to}).</>
    );
  } else {
    termNote = (
      <>
        Classes meet Tuesday, Wednesday and Thursday. The term covers {s.calWeeks} calendar weeks for {program.weeks} weeks of class,
        so {s.weeksOff === 1 ? 'one week has' : `${numWord[s.weeksOff] ?? s.weeksOff} weeks have`} no classes. The school’s {s.name} calendar will confirm which.{' '}
        <span className="tbc">break week</span>
      </>
    );
  }

  return (
    <div className="pg-enroll" style={{ display: 'contents' }}>
      <header className="mast mast--enroll">
        <div className="wrap">
          <p className="label kicker">{s.name} admissions</p>
          <h1 className="display mast__title">{s.season} enrollment<br />is <em>open.</em></h1>
          <div className="mast__row">
            <p className="lede">The {program.name} runs <strong>{s.start.long}</strong> to <strong>{s.end.long}</strong>, Day and Evening. Apply online; Admissions will contact you about the next steps.</p>
            <div className="ctas">
              <a className="btn" href="#apply">Apply now <span className="arrow">→</span></a>
              <a className="btn btn--ghost" href={`sms:${school.phone.tel}`}>Text {school.phone.display}</a>
            </div>
          </div>
        </div>
      </header>

      {/* TERM CALENDAR */}
      <section className="section" id="dates">
        <div className="wrap">
          <div className="sec-head term__head">
            <div>
              <h2 className="display sec-title term__title"><span>{s.start.short}</span> to <span>{s.end.short}</span></h2>
            </div>
            <p className="mute measure">{termNote}</p>
          </div>

          <ol className="cal">
            {s.weeks.map((w) => (
              <li key={w.i} className={['cal__wk', w.i === 1 && 'cal__wk--first', w.i === last && 'cal__wk--last', w.off && 'cal__wk--off'].filter(Boolean).join(' ')}>
                <span className="mono cal__n">{String(w.i).padStart(2, '0')}</span>
                <span className="cal__dates">{w.from} – {w.to}</span>
                {w.i === 1 && <span className="cal__tag">First class {s.start.weekday}</span>}
                {w.i === last && <span className="cal__tag">Last day {s.end.short}</span>}
                {w.off && <span className="cal__tag">No classes</span>}
              </li>
            ))}
            <li className="cal__legend">
              <span className="mono">{s.calWeeks} calendar weeks</span>
              <span className="mono">{program.weeks} class weeks</span>
              {s.weeksOff > 0 && (
                <span className="mono">
                  {s.weeksOff} week{s.weeksOff > 1 ? 's' : ''} off {off ? `(week ${off.i})` : <span className="tbc">which?</span>}
                </span>
              )}
            </li>
          </ol>

          <div className="keys">
            <div className="key"><p className="label">Admissions</p><p className="serif key__v">Open now</p><p className="mono mute">Apply any time before the start</p></div>
            <div className="key"><p className="label">First class</p><p className="serif key__v">{s.start.long}</p><p className="mono mute">Day 10 AM<br />Evening 6 PM</p></div>
            <div className="key"><p className="label">Exit week</p><p className="serif key__v">Portfolio shoot</p><p className="mono mute">Last Thursday of the program</p></div>
            <div className="key"><p className="label">After graduation</p><p className="serif key__v">Mentorship begins</p><p className="mono mute">Mentor assigned on completion</p></div>
          </div>
        </div>
      </section>

      {/* CHOOSE COHORT */}
      <section className="section section--paper2" id="cohort">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="display sec-title">Day or evening</h2>
          </div>
          <fieldset className="pick" data-pick>
            <legend className="visually-hidden">Choose Day or Evening program</legend>
            {program.cohorts.map((c, i) => (
              <label className="pick__opt" key={c.id}>
                <input type="radio" name="cohort" value={c.id} defaultChecked={i === 0} />
                <span className="pick__card">
                  <span className="label pick__k">{c.name} program</span>
                  <span className="display pick__h">{c.short}</span>
                  <span className="pick__d">{program.days}<br />{c.hours}</span>
                  <span className="mono pick__f">{c.id === 'day' ? 'Weekday daytime, three days a week' : 'Fits around a daytime job'}</span>
                </span>
              </label>
            ))}
          </fieldset>
          <p className="pick__sum mono" data-pick-summary aria-live="polite">Your first class: {s.start.long}, 10:00 AM.</p>
        </div>
      </section>

      {/* TUITION */}
      <section className="section" id="tuition">
        <div className="wrap tui">
          <div>
            <h2 className="display sec-title">Tuition and payment</h2>
            <p className="measure">Tuition covers the full program, your professional makeup kit, headshots and a portfolio shoot with professional models. There’s no financial aid, but monthly payment plans are available.</p>
            <ul className="tui__methods">{tuition.methods.map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
          <div className="receipt" aria-label="Tuition breakdown">
            <p className="label receipt__h">{program.name}, {s.name}</p>
            <dl>
              <div><dt>Program tuition</dt><dd>{money(s.tuition)}</dd></div>
              <div className="receipt__sub"><dt>Includes pro kit, headshots, portfolio shoot, certificate</dt><dd>incl.</dd></div>
              <div><dt>Registration deposit {!s.depositConfirmed && <span className="tbc">confirm amount</span>}<small>Non-refundable, due with your enrollment forms, counts toward tuition</small></dt><dd>{money(s.deposit)}</dd></div>
              <div className="receipt__bal"><dt>Balance</dt><dd>{money(s.balance)}</dd></div>
              <div className="receipt__sub"><dt>Monthly plan via {tuition.planProvider}: added fee <span className="tbc">confirm</span></dt><dd>opt.</dd></div>
              <div className="receipt__sub"><dt>Online card payments: processing fee</dt><dd>opt.</dd></div>
            </dl>
            <p className="mono receipt__foot">Tuition as published for {s.year}. Financial aid is not offered.</p>
          </div>
        </div>
      </section>

      {/* REQUIREMENTS + STEPS */}
      <section className="section section--ink">
        <div className="wrap reqs">
          <div>
            <h2 className="display sec-title">Who can enroll</h2>
            <ul className="reqs__list">{requirements.map((r) => <li key={r}>{r}</li>)}</ul>
          </div>
          <div>
            <h3 className="steps__h serif">How enrollment works</h3>
            <ol className="steps">
              <li><span className="mono">01</span><div><p className="serif">Submit the admissions form</p><p className="mute">Choose the Day or Evening course.</p></div></li>
              <li><span className="mono">02</span><div><p className="serif">Admissions gets in touch</p><p className="mute">{school.admissions.name} from Admissions contacts you about next steps.</p></div></li>
              <li><span className="mono">03</span><div><p className="serif">Enrollment forms &amp; deposit</p><p className="mute">The non-refundable {money(s.deposit)} deposit is due when you submit your enrollment forms and counts toward tuition. You can cancel in writing within five business days of admission.</p></div></li>
              <li><span className="mono">04</span><div><p className="serif">Pay the balance or start a plan</p><p className="mute">Cashier’s check, card or {tuition.planProvider}. <span className="tbc">timing to confirm</span></p></div></li>
              <li><span className="mono">05</span><div><p className="serif">First class</p><p className="mute">{s.start.long}.</p></div></li>
            </ol>
          </div>
        </div>
      </section>

      {/* APPLY */}
      <section className="section" id="apply">
        <div className="wrap apply">
          <div className="apply__intro">
            <h2 className="display sec-title">Apply</h2>
            <p className="measure">A short form. Once it’s in, Admissions will contact you about the next steps.</p>
            <div className="apply__contact">
              <p className="label mute">Prefer to talk first?</p>
              <p className="serif apply__name">{school.admissions.name}, {school.admissions.role}</p>
              <p><a href={`sms:${school.phone.tel}`}>Text</a> or <a href={`tel:${school.phone.tel}`}>call {school.phone.display}</a><br /><a href={`mailto:${school.admissions.email}`}>{school.admissions.email}</a></p>
            </div>
          </div>

          <form className="form" data-preview-form noValidate>
            <p className="form__note mono">Preview: this form isn’t connected and sends nothing.</p>
            <div className="form__row">
              <label htmlFor="f-first">First name</label>
              <input id="f-first" name="first" autoComplete="given-name" required />
            </div>
            <div className="form__row">
              <label htmlFor="f-last">Last name</label>
              <input id="f-last" name="last" autoComplete="family-name" required />
            </div>
            <div className="form__row form__row--full">
              <label htmlFor="f-email">Email</label>
              <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required />
            </div>
            <div className="form__row form__row--full">
              <label htmlFor="f-phone">Mobile <span className="mute">(optional)</span></label>
              <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" />
            </div>
            <fieldset className="form__row form__row--full form__seg">
              <legend>Program</legend>
              <label><input type="radio" name="f-cohort" value="day" defaultChecked data-form-cohort /> <span>Day, 10a–2p</span></label>
              <label><input type="radio" name="f-cohort" value="evening" data-form-cohort /> <span>Evening, 6p–10p</span></label>
            </fieldset>
            <div className="form__row form__row--full">
              <label htmlFor="f-exp">Where are you with makeup?</label>
              <select id="f-exp" name="experience">
                <option>Brand new</option>
                <option>Self-taught / friends &amp; family</option>
                <option>Working, want to go pro</option>
                <option>Changing careers</option>
              </select>
            </div>
            <label className="form__check form__row--full">
              <input type="checkbox" name="age" required />
              <span>I’m 18 or older, or I’m 15–17 and will provide written parental consent or a letter from my high school.</span>
            </label>
            <button className="btn form__submit" type="submit">Send application <span className="arrow">→</span></button>
            <p className="form__done serif" hidden data-preview-done>Preview only. On the live site this would go straight to Admissions.</p>
          </form>
        </div>
      </section>

      {/* REFUNDS */}
      <section className="section section--paper2" id="refunds">
        <div className="wrap">
          <div className="sec-head">
            <h2 className="display sec-title">Refunds</h2>
            <p className="mute measure">From the 2027 catalog. You can cancel your enrollment agreement in writing until midnight of the fifth business day after admission. A hardship withdrawal policy covers illness, caregiving, transport and cost-of-living shocks.</p>
          </div>
          <ol className="refund">
            {refundSchedule.map((r, i) => (
              <li key={r.when} style={{ '--i': i } as CSSProperties}>
                <span className="display refund__v">{r.refund}</span>
                <span className="refund__w">{r.when}</span>
                {'note' in r && r.note && <span className="mono refund__n">{r.note}</span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* OUTCOMES */}
      <section className="section" id="outcomes">
        <div className="wrap out">
          <div>
            <h2 className="display sec-title">Published outcomes</h2>
            <p className="mute measure">From the school’s Institutional Disclosures table for {outcomes.period}, as required by the Illinois Board of Higher Education. The school does not guarantee job placement. <span className="tbc">school to confirm</span></p>
          </div>
          <dl className="out__grid">
            <div><dt className="label">Admitted</dt><dd className="display">{outcomes.admitted}</dd></div>
            <div><dt className="label">Completed</dt><dd className="display">{outcomes.completed}</dd></div>
            <div><dt className="label">Still enrolled</dt><dd className="display">{outcomes.stillEnrolled}</dd></div>
            <div><dt className="label">Placed in field</dt><dd className="display">{outcomes.placedInField}</dd></div>
            <div className="out__wide"><dt className="label">Average reported starting salary</dt><dd className="display">{money(outcomes.avgStartingSalary)}</dd></div>
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--paper2" id="faq">
        <div className="wrap faq">
          <div>
            <h2 className="display sec-title">Questions</h2>
          </div>
          <div className="faq__list">
            {faq.map((f) => (
              <details key={f.q}>
                <summary><span className="serif">{f.q}</span><span className="faq__plus" aria-hidden="true"></span></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <EnrollSync startLong={s.start.long} />
    </div>
  );
}
