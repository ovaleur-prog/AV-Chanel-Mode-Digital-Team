import type { ReactNode } from 'react'

interface Props {
  index: number
  total: number
  kicker: string
  title: string
  dark?: boolean
  children: ReactNode
  footnote?: string
}

export function SlideShell({ index, total, kicker, title, dark, children, footnote }: Props) {
  const fg = dark ? 'text-paper' : 'text-ink'
  const rule = dark ? 'border-paper/40' : 'border-ink'
  return (
    <section
      aria-roledescription="slide"
      aria-label={`${index} sur ${total} : ${title}`}
      className={`slide-enter flex min-h-full flex-col px-6 py-8 md:h-full md:px-24 md:py-16 ${dark ? 'bg-ink' : 'bg-paper'} ${fg}`}
    >
      <header className={`flex items-baseline justify-between border-b pb-4 ${rule}`}>
        <span className="eyebrow">{kicker}</span>
        <span className="eyebrow tabular-nums">
          {String(index).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </header>
      <h2 className="title mt-8 max-w-[1300px] text-[28px] md:mt-10 md:text-[46px]">{title}</h2>
      <div className="mt-8 flex-1 md:mt-10 md:min-h-0">{children}</div>
      {footnote && <p className={`mt-6 text-[15px] tracking-wide ${dark ? 'text-paper/70' : 'text-stone'}`}>{footnote}</p>}
    </section>
  )
}
