import { useRef, useState, type KeyboardEvent } from 'react'
import { kpis, matrixItems } from '../content/data'

const quadrants = [
  { label: 'Paris structurants', pos: 'left-4 top-3' },
  { label: 'Pilotes prioritaires', pos: 'right-4 top-3 text-right' },
  { label: 'À réévaluer', pos: 'left-4 bottom-3' },
  { label: 'Gains rapides ciblés', pos: 'right-4 bottom-3 text-right' },
]

export function PriorityMatrix() {
  const [sel, setSel] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const item = matrixItems[sel]

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const delta = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!delta) return
    e.preventDefault()
    e.stopPropagation()
    const next = (i + delta + matrixItems.length) % matrixItems.length
    setSel(next)
    refs.current[next]?.focus()
  }

  return (
    <div className="grid h-full gap-10 md:min-h-0 md:grid-cols-[1fr_520px]">
      <div className="flex min-h-[360px] flex-col">
        <div className="flex flex-1 gap-3">
          <div className="flex items-center"><span className="eyebrow [writing-mode:vertical-rl] rotate-180">Valeur attendue →</span></div>
          <div role="listbox" aria-label="Exemples illustratifs, matrice valeur / faisabilité" className="relative flex-1 border border-ink">
            <div className="absolute inset-y-0 left-1/2 border-l border-ink/40" />
            <div className="absolute inset-x-0 top-1/2 border-t border-ink/40" />
            <div className="hatch absolute right-0 top-0 h-1/2 w-1/2 opacity-[.06]" />
            {quadrants.map((q) => (
              <span key={q.label} className={`eyebrow absolute !text-[11px] text-stone ${q.pos}`}>{q.label}</span>
            ))}
            {matrixItems.map((m, i) => (
              <button
                key={m.id}
                ref={(el) => { refs.current[i] = el }}
                type="button"
                role="option"
                aria-selected={i === sel}
                tabIndex={i === sel ? 0 : -1}
                onClick={() => setSel(i)}
                onKeyDown={(e) => onKey(e, i)}
                style={{ left: `${m.x}%`, top: `${m.y}%` }}
                className={`absolute flex max-w-[230px] -translate-x-1/2 -translate-y-1/2 items-center gap-2 border px-3 py-2 text-left text-[15px] leading-tight transition-colors ${
                  i === sel ? 'border-ink bg-ink text-paper' : 'border-ink bg-paper hover:bg-mist'
                }`}
              >
                <span className="display text-[20px]">{String.fromCharCode(65 + i)}</span>
                {m.label}
              </button>
            ))}
          </div>
        </div>
        <span className="eyebrow mt-3 text-right">Faisabilité — données, intégrations, sécurité, complexité →</span>
      </div>
      <div className="flex flex-col gap-6">
        <div key={item.id} aria-live="polite" className="slide-enter border-t border-ink pt-4">
          <span className="eyebrow !text-[11px] text-stone">Exemple illustratif {String.fromCharCode(65 + sel)}</span>
          <p className="mt-2 text-[24px] leading-tight">{item.label}</p>
          <p className="mt-2 text-[17px] leading-snug text-graphite">{item.rationale}</p>
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-[15px]">
            {([['Risque', item.filters.risque], ['Fréquence', item.filters.frequence], ['Criticité', item.filters.criticite], ['Supervision', item.filters.supervision]] as const).map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-ink/15 py-1">
                <dt className="text-stone">{k}</dt><dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[15px]"><span className="text-stone">KPI suivi : </span>{item.kpi}</p>
        </div>
        <div className="border-t border-ink pt-4">
          <span className="eyebrow !text-[11px]">KPI de référence</span>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-[16px]">
            {kpis.map((k) => <li key={k} className={k === item.kpi ? 'font-semibold' : ''}>— {k}</li>)}
          </ul>
        </div>
      </div>
    </div>
  )
}
