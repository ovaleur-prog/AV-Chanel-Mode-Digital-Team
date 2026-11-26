import { useState } from 'react'
import { Bot, Database, UserCheck } from 'lucide-react'
import { actorLabels, flowSteps, type Actor } from '../content/data'

const icons: Record<Actor, typeof Bot> = { agent: Bot, data: Database, human: UserCheck }

function ActorTag({ actor }: { actor: Actor }) {
  const Icon = icons[actor]
  const style =
    actor === 'human' ? 'bg-ink text-paper border-ink' : actor === 'data' ? 'border-dashed border-ink' : 'border-ink'
  return (
    <span className={`inline-flex items-center gap-1.5 border px-2 py-1 text-[12px] uppercase tracking-[.12em] ${style}`}>
      <Icon size={14} aria-hidden /> {actorLabels[actor]}
    </span>
  )
}

export function ProcessFlow() {
  const [mode, setMode] = useState<'classic' | 'target'>('target')
  return (
    <div className="flex h-full flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div role="radiogroup" aria-label="Choix du parcours" className="inline-flex border border-ink">
          {(['classic', 'target'] as const).map((m) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={mode === m}
              onClick={() => setMode(m)}
              className={`eyebrow px-5 py-2.5 ${mode === m ? 'bg-ink text-paper' : 'hover:bg-mist'}`}
            >
              {m === 'classic' ? 'Parcours classique — illustratif' : 'Parcours agentisé — cible'}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Légende">
          {(['agent', 'data', 'human'] as Actor[]).map((a) => <ActorTag key={a} actor={a} />)}
        </div>
      </div>
      <ol className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 md:min-h-0 md:grid-cols-4 md:grid-rows-2">
        {flowSteps.map((s) => {
          const human = mode === 'target' && s.actors.includes('human') && s.actors.length === 1
          return (
            <li
              key={s.n}
              className={`flex flex-col border p-5 transition-colors duration-300 ${
                mode === 'classic' ? 'border-stone/60 border-dashed text-graphite' : human ? 'border-ink bg-ink text-paper' : 'border-ink'
              }`}
            >
              <div className="flex items-baseline gap-3">
                <span className="display text-[34px]">{s.n}</span>
                <span className="text-[19px] leading-tight font-medium">{s.title}</span>
              </div>
              <p key={mode} className="slide-enter mt-3 flex-1 text-[17px] leading-snug">
                {mode === 'classic' ? s.classic : s.target}
              </p>
              {mode === 'target' && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {s.actors.map((a) => (
                    <span key={a} className={human ? 'invert' : ''}><ActorTag actor={a} /></span>
                  ))}
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
