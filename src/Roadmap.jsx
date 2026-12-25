// Preview-only screen for upcoming modules. No data, API or schema behind it yet.

/** Display order. The first entry is the next one to be built. */
export const modules = ['pharmacy', 'booking', 'billing', 'analytics']
export const nextUp = 'pharmacy'

const paths = {
  pharmacy: 'M10.5 20.5a4.95 4.95 0 01-7-7l10-10a4.95 4.95 0 017 7zM8.5 8.5l7 7',
  booking: 'M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 003.4 0',
  billing: 'M5 3h14v18l-2.3-1.5L14.3 21 12 19.5 9.7 21l-2.4-1.5L5 21zM9 8h6M9 12h6',
  analytics: 'M4 20V10m6 10V4m6 16v-7m4 7H2',
}

export const ModuleIcon = ({ id, className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={`${className} shrink-0`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[id]} /></svg>
)

export const NextPill = ({ children }) => (
  <span className="shrink-0 rounded-full bg-brand px-2 py-0.5 text-[11px] font-medium text-brand-ink">{children}</span>
)

const SoonPill = ({ children }) => (
  <span className="inline-block shrink-0 rounded-full border border-line bg-sunk px-2.5 py-0.5 text-xs font-medium text-muted">{children}</span>
)

export default function Roadmap({ t, selected, onSelect }) {
  const r = t.roadmap
  const m = r.modules[selected]
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{r.title}</h1>
        <p className="mt-1 text-muted">{r.subtitle}</p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-5">
        <ul className="space-y-3 lg:col-span-2">
          {modules.map((id) => (
            <li key={id}>
              <button type="button" onClick={() => onSelect(id)} aria-pressed={selected === id}
                className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-start transition-colors ${id === nextUp ? 'border-brand' : 'border-line'} ${selected === id ? 'bg-tint text-brand' : 'bg-card hover:bg-sunk'}`}>
                <ModuleIcon id={id} />
                <span className="min-w-0 flex-1 font-medium">{r.modules[id].title}</span>
                {id === nextUp && <NextPill>{r.next}</NextPill>}
              </button>
            </li>
          ))}
        </ul>

        <section aria-live="polite" className={`rounded-2xl border bg-card p-5 md:p-6 lg:col-span-3 ${selected === nextUp ? 'border-brand' : 'border-line'}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-tint text-brand"><ModuleIcon id={selected} className="h-6 w-6" /></div>
            <div className="flex items-center gap-2">
              {selected === nextUp && <NextPill>{r.next}</NextPill>}
              <SoonPill>{r.soon}</SoonPill>
            </div>
          </div>
          <h2 className="mt-4 text-xl font-semibold">{m.title}</h2>
          <p className="mt-2 leading-relaxed text-muted">{m.desc}</p>
          <h3 className="mt-5 text-sm font-semibold">{r.planned}</h3>
          <ul className="mt-2 list-disc space-y-1.5 ps-5 leading-relaxed marker:text-brand">
            {m.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
          <p className="mt-5 rounded-xl border border-dashed border-line p-3 text-sm text-muted">{m.note || r.notYet}</p>
        </section>
      </div>
    </div>
  )
}
