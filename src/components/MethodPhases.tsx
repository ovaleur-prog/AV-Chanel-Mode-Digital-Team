import { useState } from 'react'

const phases = [
  { title: 'Cartographier', objective: 'Comprendre où se crée et se perd la valeur.',
    activities: 'Activités, décisions, irritants visibles et invisibles, métriques de référence.', deliverable: 'Cartographie et baseline' },
  { title: 'Redessiner', objective: 'Réinventer le processus autour des décisions.',
    activities: 'Moments de valeur, partage humain / agent, points d’escalade, gestion des exceptions.', deliverable: 'Processus cibles' },
  { title: 'Prioriser', objective: 'Choisir les agents qui améliorent un KPI.',
    activities: 'Valeur, faisabilité, risques, fréquence ; pondération co-construite.', deliverable: 'Matrice d’agentisation · backlog' },
  { title: 'Préparer', objective: 'Rendre le passage au pilote sûr et mesurable.',
    activities: 'Pilotes, niveaux d’autonomie, gouvernance, mesure de la valeur, déploiement.', deliverable: 'Business cases · roadmap' },
]

const gates = ['G1 · Valeur', 'G2 · Solution', 'G3 · ROI']
const gateAfter: Record<number, string> = { 0: gates[0], 2: gates[1], 3: gates[2] }
const tracks = ['Data & sécurité', 'Organisation & adoption', 'Risque, conformité & éthique']

export function MethodPhases() {
  const [sel, setSel] = useState(1)
  const p = phases[sel]
  return (
    <div className="flex h-full flex-col gap-6">
      <ol className="grid grid-cols-1 gap-3 md:grid-cols-4 md:gap-0">
        {phases.map((x, i) => (
          <li key={x.title} className="relative">
            <button
              type="button"
              aria-pressed={i === sel}
              onClick={() => setSel(i)}
              className={`flex h-full w-full flex-col items-start border border-ink p-6 text-left transition-colors md:border-l-0 ${i === 0 ? 'md:border-l' : ''} ${
                i === sel ? 'bg-ink text-paper' : 'hover:bg-mist'
              }`}
            >
              <span className="display text-[56px] leading-none">{i + 1}</span>
              <span className="title mt-6 text-[24px]">{x.title}</span>
              <span className="mt-2 text-[17px] opacity-80">{x.deliverable}</span>
            </button>
            {gateAfter[i] && (
              <span className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 rotate-45 border border-ink bg-paper p-2 md:block" aria-hidden>
                <span className="block h-2 w-2 bg-ink" />
              </span>
            )}
          </li>
        ))}
      </ol>
      <div className="hidden grid-cols-4 md:grid" aria-label="Moments de décision">
        {phases.map((_, i) => (
          <span key={i} className="eyebrow !text-[11px] text-right">{gateAfter[i] ? `◆ ${gateAfter[i]} · go / no go` : ''}</span>
        ))}
      </div>
      <div key={sel} aria-live="polite" className="slide-enter grid flex-1 gap-8 border-t border-ink pt-5 md:min-h-0 md:grid-cols-3">
        <div>
          <span className="eyebrow !text-[11px] text-stone">Objectif</span>
          <p className="mt-2 text-[24px] leading-tight">{p.objective}</p>
        </div>
        <div>
          <span className="eyebrow !text-[11px] text-stone">Activités</span>
          <p className="mt-2 text-[19px] leading-snug text-graphite">{p.activities}</p>
        </div>
        <div>
          <span className="eyebrow !text-[11px] text-stone">Livrable</span>
          <p className="mt-2 text-[24px] leading-tight">{p.deliverable}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-3 border border-dashed border-ink px-5 py-3">
        <span className="eyebrow !text-[11px]">Tracks transverses</span>
        {tracks.map((t) => (
          <span key={t} className="border border-ink px-3 py-1 text-[14px]">{t}</span>
        ))}
        <span className="ml-auto text-[15px] text-stone">Partir des objectifs et des décisions, pas des outils.</span>
      </div>
    </div>
  )
}
