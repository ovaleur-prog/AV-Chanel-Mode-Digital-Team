import { useState } from 'react'
import { statusLabels, type Rex, type RexStatus } from '../content/rex'

const order: RexStatus[] = ['realise', 'en-cours', 'proposition', 'a-confirmer']

export function RexSlide({ rex }: { rex: Rex }) {
  const [stage, setStage] = useState(0)
  const s = rex.stages[stage]
  return (
    <div className="flex h-full flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-ink/20 pb-4">
        <div>
          <span className="eyebrow !text-[11px] text-stone">Référence anonymisée</span>
          <p className="mt-1 text-[24px]">{rex.client} <span className="text-stone">— {rex.programme}</span></p>
        </div>
        <ul className="flex flex-wrap gap-2" aria-label="Statut de la référence">
          {order.map((st) => (
            <li
              key={st}
              aria-current={st === rex.status ? 'true' : undefined}
              className={`border px-3 py-1 text-[11px] uppercase tracking-[.12em] ${
                st === rex.status ? 'border-ink bg-ink text-paper' : 'border-ink/25 text-stone'
              }`}
            >
              {statusLabels[st]}
            </li>
          ))}
        </ul>
      </div>
      <div className="grid flex-1 gap-8 md:min-h-0 md:grid-cols-[300px_1fr_360px]">
        <div className="space-y-5">
          <div>
            <span className="eyebrow !text-[11px] text-stone">Contexte</span>
            <p className="mt-2 text-[19px] leading-snug">{rex.context}</p>
          </div>
          <div className="border-t border-ink/20 pt-4">
            <span className="eyebrow !text-[11px] text-stone">Problématique</span>
            <p className="mt-2 text-[19px] leading-snug">{rex.problem}</p>
          </div>
          <p className="border-t border-ink/20 pt-4 text-[14px] italic text-stone">{rex.statusNote}</p>
        </div>
        <div className="flex flex-col">
          <span className="eyebrow !text-[11px] text-stone">Solution mise en œuvre</span>
          <ol className="mt-3 grid grid-cols-2 gap-2 md:grid-cols-4">
            {rex.stages.map((x, i) => (
              <li key={x.label} className="relative">
                <button
                  type="button"
                  aria-pressed={i === stage}
                  onClick={() => setStage(i)}
                  className={`flex h-full w-full flex-col items-start border border-ink px-3 py-3 text-left transition-colors ${
                    i === stage ? 'bg-ink text-paper' : 'hover:bg-mist'
                  }`}
                >
                  <span className="display text-[24px] leading-none">{i + 1}</span>
                  <span className="mt-2 text-[14px] uppercase leading-tight tracking-[.1em]">{x.label}</span>
                </button>
              </li>
            ))}
          </ol>
          <div key={stage} aria-live="polite" className="slide-enter mt-4 flex-1 border border-dashed border-ink p-6">
            <span className="eyebrow !text-[11px] text-stone">{s.label}</span>
            <p className="mt-3 text-[21px] leading-snug">{s.detail}</p>
          </div>
          <div className="mt-4 border-t border-ink pt-3">
            <span className="eyebrow !text-[11px] text-stone">Résultats obtenus</span>
            <p className="mt-1 text-[17px] leading-snug">{rex.results}</p>
          </div>
        </div>
        <div className="flex flex-col bg-ink p-7 text-paper">
          <span className="eyebrow !text-[11px]">Transposable à Digital Mode</span>
          <ol className="mt-5 flex-1 space-y-4">
            {rex.lessons.map((l, i) => (
              <li key={l} className="flex gap-4 border-t border-paper/30 pt-4 text-[18px] leading-snug">
                <span className="display text-[22px]">{i + 1}</span>
                {l}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
