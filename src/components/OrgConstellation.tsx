import { useState } from 'react'

type Kind = 'hub' | 'human' | 'agent'

interface Node {
  id: string
  kind: Kind
  label: string
  x: number
  y: number
  role: string
  relies: string
  owns: string
}

const nodes: Node[] = [
  { id: 'hub', kind: 'hub', label: 'Valeur & décisions', x: 50, y: 50,
    role: 'Le centre de gravité de l’organisation : chaque flux converge vers une décision documentée et mesurée.',
    relies: 'Données partagées, KPI de référence, historique des arbitrages.',
    owns: 'Une gouvernance commune : qui décide, sur quels critères, avec quel niveau de confiance.' },
  { id: 'mgmt', kind: 'human', label: 'Management', x: 50, y: 9,
    role: 'Pilote un portefeuille par la valeur et anticipe les tensions de ressources.',
    relies: 'Agent Portefeuille, Agent Capacité.',
    owns: 'Arbitrages d’investissement, priorités, réallocations.' },
  { id: 'cp', kind: 'human', label: 'Chefs de projet', x: 11, y: 50,
    role: 'Orchestrent l’exécution et traitent les risques avant qu’ils ne deviennent des retards.',
    relies: 'Agent Capacité, Agent Intake.',
    owns: 'Plans de mitigation, escalades, engagements de livraison.' },
  { id: 'po', kind: 'human', label: 'Product Owners', x: 89, y: 50,
    role: 'Transforment des demandes qualifiées en produits à valeur démontrée.',
    relies: 'Agent Intake, Agent Valeur, Agent Insights.',
    owns: 'Éligibilité des demandes, hypothèses de valeur, ordre du backlog.' },
  { id: 'design', kind: 'human', label: 'Designers', x: 50, y: 91,
    role: 'Consacrent davantage de temps à la création et à l’expérience client.',
    relies: 'Agent Insights.',
    owns: 'Interprétation des insights, choix de conception.' },
  { id: 'intake', kind: 'agent', label: 'Agent Intake', x: 27, y: 25,
    role: 'Reçoit, structure et complète les demandes ; rapproche les initiatives similaires.',
    relies: 'Formulaires, backlog, historique des initiatives.',
    owns: 'Rien : il prépare. La validation revient au PO.' },
  { id: 'valeur', kind: 'agent', label: 'Agent Valeur', x: 73, y: 25,
    role: 'Formule des hypothèses coûts / bénéfices explicites avec un niveau de confiance.',
    relies: 'Référentiels de coûts, KPI métiers, initiatives passées.',
    owns: 'Rien : il recommande. Le sponsor métier tranche.' },
  { id: 'capacite', kind: 'agent', label: 'Agent Capacité', x: 27, y: 75,
    role: 'Anticipe la charge, simule des scénarios et signale les dépendances critiques.',
    relies: 'Capacités, plannings, estimations historiques.',
    owns: 'Rien : il alerte. CP et management arbitrent.' },
  { id: 'insights', kind: 'agent', label: 'Agent Insights', x: 73, y: 75,
    role: 'Synthétise recherche utilisateur et analytics de parcours en thèmes de friction.',
    relies: 'Verbatims, tests, analytics.',
    owns: 'Rien : il synthétise. Le designer interprète.' },
]

const links: [string, string][] = [
  ['mgmt', 'hub'], ['cp', 'hub'], ['po', 'hub'], ['design', 'hub'],
  ['intake', 'po'], ['intake', 'cp'], ['valeur', 'po'], ['valeur', 'mgmt'],
  ['capacite', 'cp'], ['capacite', 'mgmt'], ['insights', 'design'], ['insights', 'po'],
  ['intake', 'hub'], ['valeur', 'hub'], ['capacite', 'hub'], ['insights', 'hub'],
]

const kindLabel: Record<Kind, string> = { hub: 'Principe', human: 'Rôle humain', agent: 'Agent IA spécialisé' }

export function OrgConstellation() {
  const [sel, setSel] = useState('hub')
  const current = nodes.find((n) => n.id === sel)!
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))
  const active = (a: string, b: string) => a === sel || b === sel

  return (
    <div className="grid h-full gap-10 md:min-h-0 md:grid-cols-[1fr_460px]">
      <div className="relative min-h-[420px] border border-ink/15">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          {links.map(([a, b]) => (
            <line
              key={a + b}
              x1={byId[a].x} y1={byId[a].y} x2={byId[b].x} y2={byId[b].y}
              vectorEffect="non-scaling-stroke"
              stroke="#000"
              strokeWidth={active(a, b) ? 2 : 1}
              strokeOpacity={active(a, b) ? 1 : 0.15}
              strokeDasharray={byId[a].kind === 'agent' || byId[b].kind === 'agent' ? '5 5' : undefined}
              className="transition-all duration-300"
            />
          ))}
        </svg>
        <div role="group" aria-label="Organisation Digital Mode 2027 — sélectionner un acteur">
          {nodes.map((n) => {
            const isSel = n.id === sel
            const linked = links.some(([a, b]) => (a === sel && b === n.id) || (b === sel && a === n.id))
            const base =
              n.kind === 'hub'
                ? 'rounded-full h-36 w-36 display text-[20px] normal-case tracking-normal'
                : n.kind === 'human'
                  ? 'px-5 py-3 text-[17px] uppercase tracking-[.14em]'
                  : 'rounded-full border-dashed px-5 py-2.5 text-[15px]'
            return (
              <button
                key={n.id}
                type="button"
                aria-pressed={isSel}
                onClick={() => setSel(n.id)}
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
                className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-ink text-center transition-all duration-300 ${base} ${
                  isSel ? 'bg-ink text-paper' : n.kind === 'human' ? 'bg-mist hover:bg-paper' : 'bg-paper hover:bg-mist'
                } ${!isSel && !linked && sel !== 'hub' ? 'opacity-35' : ''}`}
              >
                {n.label}
              </button>
            )
          })}
        </div>
      </div>
      <aside aria-live="polite" className="flex flex-col">
        <div className="flex gap-4 text-[12px] uppercase tracking-[.12em]">
          <span className="flex items-center gap-2"><span className="h-3 w-5 border border-ink bg-mist" />Humain</span>
          <span className="flex items-center gap-2"><span className="h-3 w-5 rounded-full border border-dashed border-ink" />Agent IA</span>
          <span className="flex items-center gap-2"><span className="h-px w-6 border-t border-dashed border-ink" />Flux agent</span>
        </div>
        <div key={current.id} className="slide-enter mt-8 border-t border-ink pt-5">
          <span className="eyebrow !text-[11px] text-stone">{kindLabel[current.kind]}</span>
          <p className="title mt-2 text-[26px]">{current.label}</p>
          <dl className="mt-6 space-y-5">
            {[
              ['Rôle en 2027', current.role],
              [current.kind === 'agent' ? 'S’appuie sur' : 'Interagit avec', current.relies],
              [current.kind === 'agent' ? 'Décide' : 'Reste responsable de', current.owns],
            ].map(([k, v]) => (
              <div key={k} className="border-t border-ink/15 pt-3">
                <dt className="eyebrow !text-[11px] text-stone">{k}</dt>
                <dd className="mt-1 text-[19px] leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </aside>
    </div>
  )
}
