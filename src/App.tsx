import { useCallback, useEffect, useLayoutEffect, useState, type ReactNode } from 'react'
import { DayInLife } from './components/DayInLife'
import { MethodPhases } from './components/MethodPhases'
import { OpportunityCards } from './components/OpportunityCards'
import { OrgConstellation } from './components/OrgConstellation'
import { PriorityMatrix } from './components/PriorityMatrix'
import { ProcessFlow } from './components/ProcessFlow'
import { RexSlide } from './components/RexSlide'
import { SlideShell } from './components/SlideShell'
import { rexList } from './content/rex'

const W = 1600
const H = 900
const TOTAL = 12

function useStage() {
  const [s, setS] = useState({ scale: 1, desktop: true })
  useLayoutEffect(() => {
    const update = () =>
      setS({ desktop: window.innerWidth >= 768, scale: Math.min(window.innerWidth / W, window.innerHeight / H) })
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  return s
}

const readHash = () => {
  const n = parseInt(window.location.hash.slice(1), 10)
  return n >= 1 && n <= TOTAL ? n - 1 : 0
}

const frictions = [
  ['01', 'Données fragmentées', 'La valeur est dispersée entre mails, réunions, documents et outils.'],
  ['02', 'Décisions réactives', 'Les arbitrages arrivent tard, avec peu de contexte historisé.'],
  ['03', 'Gains locaux', 'Des copilotes isolés accélèrent des tâches sans changer le processus.'],
]

const trajectory = [
  { step: 'Cadrer', text: 'Ateliers CP, PO, Design, management · 2 ou 3 parcours prioritaires · données disponibles' },
  { step: 'Concevoir', text: 'Processus cible et KPI · baseline · portefeuille de pilotes priorisé' },
  { step: 'Piloter', text: 'Premier pilote : qualification des demandes business · mesure de la valeur' },
  { step: 'Étendre', text: 'Roadmap 2027 et business cases · gouvernance humain / agent' },
]

const questions = [
  'Où perd-on aujourd’hui le plus de temps ?',
  'Quels arbitrages coûtent le plus ?',
  'Quelles données sont disponibles ?',
  'Quelle décision ne doit jamais être déléguée ?',
]

function buildSlides(): ReactNode[] {
  const rex = (i: number, n: number, title: string) => (
    <SlideShell index={n} total={TOTAL} kicker={`REX · ${rexList[i].theme}`} title={title}
      footnote="Référence anonymisée. Statut et résultats à valider par l’équipe compte avant toute diffusion.">
      <RexSlide rex={rexList[i]} />
    </SlideShell>
  )
  return [
    <SlideShell index={1} total={TOTAL} kicker="Notre ambition" title="Digital Mode 2027" dark>
      <div className="flex h-full flex-col justify-between">
        <p className="display text-[56px] md:text-[112px]">Anticiper. Arbitrer. Orchestrer.</p>
        <div className="hidden items-center gap-6 md:flex" aria-hidden>
          {['Demande business', 'Décision', 'Valeur'].map((s, i) => (
            <div key={s} className="flex flex-1 items-center gap-6 last:flex-none">
              <span className="flex items-center gap-3 whitespace-nowrap">
                <span className={`h-3 w-3 border border-paper ${i === 2 ? 'bg-paper' : ''}`} />
                <span className="eyebrow">{s}</span>
              </span>
              {i < 2 && <span className="h-px flex-1 bg-paper/50" />}
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-3 border-t border-paper/40 pt-5 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[900px] text-[22px] leading-snug md:text-[26px]">
            Passer d’une IA qui assiste des tâches isolées à une organisation où humains et agents pilotent ensemble la valeur, les ressources et les décisions.
          </p>
          <p className="eyebrow whitespace-nowrap text-paper/70">Discussion exploratoire | 2 décembre 2026</p>
        </div>
      </div>
    </SlideShell>,

    <SlideShell index={2} total={TOTAL} kicker="Pourquoi" title="Pourquoi repenser les processus avec l’IA agentique ?"
      footnote="Constats à investiguer avec les équipes, pas des faits établis.">
      <div className="flex h-full flex-col gap-8">
        <div className="grid gap-10 md:grid-cols-3">
          {frictions.map(([n, title, text]) => (
            <article key={n} className="border-t border-ink pt-5">
              <span className="display text-[48px]">{n}</span>
              <h3 className="title mt-4 text-[22px]">{title}</h3>
              <p className="mt-3 text-[20px] leading-snug text-graphite">{text}</p>
            </article>
          ))}
        </div>
        <div className="grid flex-1 md:grid-cols-2">
          <div className="flex flex-col justify-between border border-dashed border-ink p-7 md:border-r-0">
            <span className="eyebrow">Tâches assistées</span>
            <div className="my-6 flex items-center gap-5" aria-hidden>
              {[0, 1, 2, 3, 4].map((k) => <span key={k} className="h-9 w-9 border border-ink/50" />)}
            </div>
            <p className="text-[21px] text-graphite">Des gains locaux, sans effet sur les décisions.</p>
          </div>
          <div className="flex flex-col justify-between bg-ink p-7 text-paper">
            <span className="eyebrow">Processus orchestré</span>
            <div className="my-6 flex items-center" aria-hidden>
              {[0, 1, 2, 3, 4].map((k) => (
                <span key={k} className="flex flex-1 items-center last:flex-none">
                  <span className={`h-9 w-9 border border-paper ${k === 4 ? 'bg-paper' : ''}`} />
                  {k < 4 && <span className="h-px flex-1 bg-paper" />}
                </span>
              ))}
            </div>
            <p className="text-[21px]">Un flux continu jusqu’à une décision documentée et mesurée.</p>
          </div>
        </div>
      </div>
    </SlideShell>,

    <SlideShell index={3} total={TOTAL} kicker="Vision" title="Digital Mode 2027 : une organisation orchestrée par la valeur"
      footnote="Organisation cible illustrative, à co-construire. Les agents préparent ; les équipes décident.">
      <OrgConstellation />
    </SlideShell>,

    <SlideShell index={4} total={TOTAL} kicker="Vision" title="Une journée dans l’équipe Digital de demain"
      footnote="Scénario entièrement fictif, destiné à illustrer la cible.">
      <DayInLife />
    </SlideShell>,

    <SlideShell index={5} total={TOTAL} kicker="Opportunités" title="Les opportunités d’agentisation par métier"
      footnote="Illustrations, à confirmer en ateliers.">
      <OpportunityCards />
    </SlideShell>,

    <SlideShell index={6} total={TOTAL} kicker="Exemple concret" title="De la demande business à l’arbitrage : avant / après"
      footnote="Parcours illustratifs, sans chiffres. L’agent prépare et recommande ; l’arbitrage final reste humain.">
      <ProcessFlow />
    </SlideShell>,

    <SlideShell index={7} total={TOTAL} kicker="Méthode" title="Notre méthodologie de transformation">
      <MethodPhases />
    </SlideShell>,

    <SlideShell index={8} total={TOTAL} kicker="Valeur" title="Comment prioriser et mesurer la valeur ?"
      footnote="Positions illustratives, sans score. Définir une baseline avant de calculer un ROI.">
      <PriorityMatrix />
    </SlideShell>,

    rex(0, 9, 'REX : industrialisation de l’AI Factory'),
    rex(1, 10, 'REX : transformation et agentisation des processus'),
    rex(2, 11, 'REX : qualification et priorisation des demandes'),

    <SlideShell index={12} total={TOTAL} kicker="Proposition" title="Notre proposition d’accompagnement pour 2027" dark>
      <div className="flex h-full flex-col gap-8">
        <ol className="grid gap-4 md:grid-cols-4 md:gap-0">
          {trajectory.map((t, i) => (
            <li key={t.step} className="border-t border-paper pt-4 md:pr-8">
              <span className="eyebrow text-paper/60">Étape {i + 1}</span>
              <p className="title mt-2 text-[26px]">{t.step}</p>
              <p className="mt-3 text-[18px] leading-snug text-paper/80">{t.text}</p>
            </li>
          ))}
        </ol>
        <div className="grid flex-1 gap-8 md:grid-cols-2">
          <ul className="space-y-3">
            {questions.map((q) => (
              <li key={q} className="display border-t border-paper/30 pt-3 text-[24px] leading-tight md:text-[28px]">{q}</li>
            ))}
          </ul>
          <div className="flex flex-col justify-end border border-paper p-8">
            <span className="eyebrow text-paper/60">À discuter · sans engagement de planning ni de budget</span>
            <p className="display mt-4 text-[36px] leading-tight md:text-[44px]">Choisissons ensemble le premier processus à réinventer.</p>
          </div>
        </div>
      </div>
    </SlideShell>,
  ]
}

export default function App() {
  const [slide, setSlide] = useState(readHash)
  const [showNotes, setShowNotes] = useState(false)
  const [notes, setNotes] = useState<string[] | null>(null)
  const { scale, desktop } = useStage()

  const go = useCallback((i: number) => {
    const next = Math.max(0, Math.min(TOTAL - 1, i))
    setSlide(next)
    history.replaceState(null, '', `#${next + 1}`)
  }, [])

  useEffect(() => {
    if (!import.meta.env.DEV) return
    void import('./content/presenterNotes').then((m) => setNotes(m.presenterNotes))
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement
      if (target.closest('[role="listbox"]')) return
      if (event.key === 'ArrowRight' || event.key === 'PageDown') go(slide + 1)
      else if (event.key === 'ArrowLeft' || event.key === 'PageUp') go(slide - 1)
      else if (event.key === 'Home') go(0)
      else if (event.key === 'End') go(TOTAL - 1)
      else if (event.key === 'n' || event.key === 'N') setShowNotes((c) => !c)
      else if (event.key === 'f' || event.key === 'F') {
        if (document.fullscreenElement) void document.exitFullscreen()
        else void document.documentElement.requestFullscreen?.()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, slide])

  const slides = buildSlides()
  const navBtn = 'border border-ink bg-paper px-2.5 py-1 text-[13px] disabled:opacity-30'

  return (
    <main className={`h-full bg-ink ${desktop ? 'flex items-center justify-center overflow-hidden' : 'overflow-auto bg-paper'}`}>
      {desktop ? (
        <div style={{ width: W * scale, height: H * scale }} className="relative overflow-hidden">
          <div style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
            <div key={slide} className="h-full">{slides[slide]}</div>
          </div>
        </div>
      ) : (
        <div key={slide} className="min-h-full pb-20">{slides[slide]}</div>
      )}
      <div className="fixed inset-x-0 top-0 z-30 h-[3px] bg-ink/10" aria-hidden>
        <div className="h-full bg-stone transition-all duration-300" style={{ width: `${((slide + 1) / TOTAL) * 100}%` }} />
      </div>
      {showNotes && notes && (
        <aside className="fixed bottom-16 left-6 z-20 max-w-[620px] border border-ink bg-paper p-4 text-[16px] shadow-xl">
          <span className="eyebrow text-stone">Notes — {slide + 1}</span>
          <p className="mt-2 leading-snug">{notes[slide]}</p>
        </aside>
      )}
      <nav aria-label="Navigation des diapositives" className="fixed right-3 bottom-2 z-30 flex items-center gap-1.5 opacity-50 transition-opacity hover:opacity-100 focus-within:opacity-100">
        <button type="button" onClick={() => go(slide - 1)} disabled={slide === 0} className={navBtn} aria-label="Diapositive précédente">←</button>
        <label className="sr-only" htmlFor="goto">Aller à la diapositive</label>
        <select
          id="goto"
          value={slide}
          onChange={(e) => go(Number(e.target.value))}
          className="border border-ink bg-paper px-1.5 py-1 text-[12px] tabular-nums"
        >
          {Array.from({ length: TOTAL }, (_, i) => (
            <option key={i} value={i}>{String(i + 1).padStart(2, '0')} / {TOTAL}</option>
          ))}
        </select>
        {notes && (
          <button type="button" onClick={() => setShowNotes((c) => !c)} className={navBtn} aria-label="Afficher les notes">N</button>
        )}
        <button type="button" onClick={() => go(slide + 1)} disabled={slide === TOTAL - 1} className={navBtn} aria-label="Diapositive suivante">→</button>
      </nav>
    </main>
  )
}
