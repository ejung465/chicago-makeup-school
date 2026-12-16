// Facts presented like a production call sheet.
export type SheetItem = { k: string; v: string; sub?: string; tbc?: boolean };
export default function CallSheet({ items, title = 'Call sheet', ref_ = 'CMS · W27', inverse = false }: { items: SheetItem[]; title?: string; ref_?: string; inverse?: boolean }) {
  return (
    <section className={`cs${inverse ? ' cs--inverse' : ''}`} aria-label={title}>
      <header className="cs__head label">
        <span>{title}</span>
        <span>{ref_}</span>
      </header>
      <dl className="cs__grid">
        {items.map((it) => (
          <div className="cs__cell" key={it.k}>
            <dt className="label">{it.k}</dt>
            <dd>
              <span className="cs__v serif">{it.v}</span>
              {it.tbc && <span className="tbc">to be confirmed</span>}
              {it.sub && <span className="cs__sub mono">{it.sub}</span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
