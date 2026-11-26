const pillars = [
  { n: '01', title: 'Process Reinvention', text: 'Cartographie des décisions, redesign du processus et répartition humain / agent.' },
  { n: '02', title: 'Scoping & Prioritization', text: 'Matrice valeur / faisabilité, critères co-construits et backlog priorisé.' },
  { n: '03', title: 'GenAI Factory', text: 'Intake des demandes, gouvernance, qualité et industrialisation.' },
]

const refs = [
  { label: 'Supports méthodologiques Onepoint', status: 'Méthodologie' },
  { label: 'Proposition GenAI Factory', status: 'Proposition — statut à confirmer' },
  { label: 'Références sectorielles sur demande', status: 'À qualifier avec l’équipe compte' },
]

export function ReferenceCards() {
  return (
    <div className="flex h-full flex-col gap-10">
      <div className="grid flex-1 gap-6 md:grid-cols-3">
        {pillars.map((p) => (
          <article key={p.n} className="flex flex-col border border-ink p-8">
            <span className="display text-[64px] leading-none">{p.n}</span>
            <h3 className="title mt-auto pt-10 text-[24px]">{p.title}</h3>
            <p className="mt-4 text-[20px] leading-snug text-graphite">{p.text}</p>
          </article>
        ))}
      </div>
      <div>
        <span className="eyebrow">Références à qualifier</span>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {refs.map((r) => (
            <li key={r.label} className="flex items-center justify-between gap-4 border-t border-dashed border-ink pt-3 text-[17px]">
              <span>{r.label}</span>
              <span className="whitespace-nowrap border border-ink px-2 py-0.5 text-[11px] uppercase tracking-[.12em]">{r.status}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
