import { useState } from 'react'

const moments = [
  { time: '08:30', who: 'Management', title: 'Briefing portefeuille',
    agent: 'A consolidé l’état du portefeuille : signaux de dérive, tensions de charge, décisions en attente.',
    human: 'Choisit les deux sujets qui méritent un arbitrage aujourd’hui.',
    change: 'On anticipe au lieu de découvrir les problèmes en comité.' },
  { time: '10:00', who: 'Product Owner', title: 'Une nouvelle demande arrive',
    agent: 'Vérifie la complétude, rapproche des initiatives similaires, propose des hypothèses de charge et de valeur.',
    human: 'Challenge les hypothèses avec le demandeur et valide l’éligibilité.',
    change: 'Une demande qualifiée en un échange, plutôt qu’en plusieurs relances.' },
  { time: '13:30', who: 'Designer', title: 'Synthèse de recherche',
    agent: 'Regroupe verbatims et résultats de tests, propose des thèmes de friction sourcés.',
    human: 'Interprète, choisit les hypothèses à tester et conçoit.',
    change: 'Le temps libéré revient à la création et à l’expérience client.' },
  { time: '16:00', who: 'Chef de projet', title: 'Revue des risques',
    agent: 'Signale une dépendance critique entre deux projets et simule deux scénarios de planning.',
    human: 'Retient un scénario et décide de l’escalade.',
    change: 'Le risque est traité avant de devenir un retard.' },
  { time: '17:30', who: 'Comité', title: 'Arbitrage tracé',
    agent: 'Prépare le dossier : options, recommandation, niveau de confiance, données sources.',
    human: 'Décide. La décision et sa justification sont historisées.',
    change: 'Chaque arbitrage enrichit les estimations suivantes : l’organisation apprend.' },
]

export function DayInLife() {
  const [i, setI] = useState(0)
  const m = moments[i]
  return (
    <div className="flex h-full flex-col gap-8">
      <ol className="relative grid grid-cols-5" aria-label="Cinq moments d’une journée (scénario fictif)">
        <span className="absolute left-[10%] right-[10%] top-[22px] h-px bg-ink/30" aria-hidden />
        <span
          className="absolute left-[10%] top-[22px] h-px bg-ink transition-all duration-500"
          style={{ width: `${i * 20}%` }}
          aria-hidden
        />
        {moments.map((x, k) => (
          <li key={x.time} className="relative flex justify-center">
            <button type="button" aria-pressed={k === i} onClick={() => setI(k)} className="group flex flex-col items-center gap-3">
              <span className={`flex h-11 w-11 items-center justify-center rounded-full border border-ink transition-colors ${k <= i ? 'bg-ink text-paper' : 'bg-paper group-hover:bg-mist'}`}>
                <span className="text-[13px]">{k + 1}</span>
              </span>
              <span className="display text-[26px] tabular-nums">{x.time}</span>
              <span className="eyebrow !text-[11px] text-stone">{x.who}</span>
            </button>
          </li>
        ))}
      </ol>
      <div key={m.time} className="slide-enter grid flex-1 gap-0 md:min-h-0 md:grid-cols-[1.1fr_1fr_1fr]">
        <div className="flex flex-col justify-between border border-ink p-8">
          <span className="eyebrow !text-[11px] text-stone">Moment {i + 1} / 5 · {m.who}</span>
          <p className="display text-[44px] leading-[1.05]">{m.title}</p>
          <p className="border-t border-ink pt-3 text-[19px] leading-snug">{m.change}</p>
        </div>
        <div className="border border-dashed border-ink p-8 md:border-l-0">
          <span className="eyebrow !text-[11px]">L’agent prépare</span>
          <p className="mt-5 text-[21px] leading-snug text-graphite">{m.agent}</p>
        </div>
        <div className="bg-ink p-8 text-paper">
          <span className="eyebrow !text-[11px]">L’humain décide</span>
          <p className="mt-5 text-[21px] leading-snug">{m.human}</p>
        </div>
      </div>
    </div>
  )
}
