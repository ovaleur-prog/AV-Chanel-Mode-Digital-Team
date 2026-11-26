import { useState } from 'react'
import { opportunities, roleLabels, type Role } from '../content/data'

const filters: (Role | 'all')[] = ['all', 'CP', 'PO', 'Design', 'Management']

export function OpportunityCards() {
  const [filter, setFilter] = useState<Role | 'all'>('all')
  const [selected, setSelected] = useState<string>('qualification')
  const current = opportunities.find((o) => o.id === selected)

  return (
    <div className="flex h-full flex-col gap-6">
      <div role="group" aria-label="Filtrer par rôle" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`eyebrow border border-ink px-4 py-2 transition-colors ${filter === f ? 'bg-ink text-paper' : 'hover:bg-mist'}`}
          >
            {f === 'all' ? 'Tous' : f === 'Design' ? 'Design' : f}
          </button>
        ))}
      </div>
      <div className="grid flex-1 gap-6 md:min-h-0 md:grid-cols-[1fr_440px]">
        <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 md:grid-rows-2">
          {opportunities.map((o, i) => {
            const active = filter === 'all' || o.role === filter
            const isSel = o.id === selected
            return (
              <li key={o.id}>
                <button
                  type="button"
                  disabled={!active}
                  aria-expanded={isSel}
                  aria-controls="opportunity-detail"
                  onClick={() => setSelected(o.id)}
                  className={`flex h-full w-full flex-col justify-between border p-5 text-left transition-all duration-300 ${
                    isSel ? 'border-ink bg-ink text-paper' : 'border-ink hover:bg-mist'
                  } ${active ? '' : 'cursor-default opacity-20'}`}
                >
                  <span className="eyebrow !text-[11px] opacity-70">
                    {String(i + 1).padStart(2, '0')} — {roleLabels[o.role]}
                  </span>
                  <span className="mt-6 text-[22px] leading-tight">{o.title}</span>
                </button>
              </li>
            )
          })}
        </ul>
        <aside id="opportunity-detail" aria-live="polite" className="border-l border-ink pl-8">
          {current && (
            <dl key={current.id} className="slide-enter space-y-5">
              <div>
                <span className="eyebrow text-stone">{roleLabels[current.role]}</span>
                <p className="mt-2 text-[26px] leading-tight">{current.title}</p>
              </div>
              {[
                ['Bénéfice attendu', current.benefit],
                ['Données nécessaires', current.data],
                ['Décision humaine', current.decision],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-ink/20 pt-3">
                  <dt className="eyebrow !text-[11px] text-stone">{k}</dt>
                  <dd className="mt-1 text-[19px] leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          )}
        </aside>
      </div>
    </div>
  )
}
