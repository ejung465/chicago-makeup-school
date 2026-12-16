// "Start here" panel at the top of the editor dashboard: the three things Nini and Lauren change most.
const tasks = [
  { href: '/studio-admin/globals/session', title: 'Dates & prices', body: 'Session name, first and last class, tuition, deposit, Open House.' },
  { href: '/studio-admin/globals/home-page', title: 'Home page', body: 'Intro text, story, and the main photos.' },
  { href: '/studio-admin/globals/program-page', title: 'Program page', body: 'Intro, the class-day text and photo.' },
  { href: '/studio-admin/collections/faculty', title: 'Faculty', body: 'Names, what they teach, bios and headshots. Drag to reorder.' },
  { href: '/studio-admin/collections/media', title: 'Photos', body: 'Upload a photo and set its focal point.' },
];
export default function Welcome() {
  return (
    <section className="cms-welcome">
      <p className="cms-welcome__lead">
        Pick what you want to change. Press <strong>Save</strong> when you’re done: the website updates straight away.
        The eye icon next to Save shows the page side by side while you edit.
      </p>
      <div className="cms-welcome__grid">
        {tasks.map((t) => (
          <a key={t.href} className="cms-welcome__card" href={t.href}>
            <span className="cms-welcome__title">{t.title} →</span>
            <span className="cms-welcome__body">{t.body}</span>
          </a>
        ))}
      </div>
      <p className="cms-welcome__foot">
        <a href="/" target="_blank" rel="noopener">Open the website in a new tab ↗</a>
      </p>
    </section>
  );
}
