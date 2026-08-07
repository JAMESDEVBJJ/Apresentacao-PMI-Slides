import { useCallback, useEffect, useState } from 'react'
import { deckTitle, slides } from './slides.js'

type Block = { t: string; v: any }
type Slide = { mark: string; section: string; blocks: Block[] }

const deck = slides as Slide[]

function pad(n: number) {
  return String(n).padStart(2, '0')
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.t) {
          case 'h':
            return (
              <h2
                key={i}
                className="font-display text-[clamp(1.7rem,3.4vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-paper text-balance"
              >
                {b.v}
              </h2>
            )
          case 'lead':
            return (
              <p key={i} className="max-w-3xl text-[clamp(1.05rem,1.5vw,1.35rem)] leading-relaxed text-paper">
                {b.v}
              </p>
            )
          case 'p':
            return (
              <p key={i} className="max-w-3xl text-[15px] leading-relaxed text-paper-dim md:text-base">
                {b.v}
              </p>
            )
          case 'q':
            return (
              <p
                key={i}
                className="border-l-2 border-ochre py-1 pl-5 font-sans text-[clamp(1.1rem,2vw,1.6rem)] leading-snug text-paper italic"
              >
                {b.v}
              </p>
            )
          case 'note':
            return (
              <p
                key={i}
                className="max-w-3xl border-t border-rule pt-4 font-mono text-[13px] leading-relaxed text-sage"
              >
                {b.v}
              </p>
            )
          case 'ul':
            return (
              <ul key={i} className="grid max-w-3xl gap-2">
                {(b.v as string[]).map((item, j) => (
                  <li key={j} className="flex gap-3 text-[15px] leading-relaxed text-paper">
                    <span className="mt-[0.55em] h-px w-4 shrink-0 bg-ochre" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )
          case 'grid':
            return (
              <div key={i} className="flex flex-wrap gap-2">
                {(b.v as string[]).map((item, j) => (
                  <span
                    key={j}
                    className="rounded-full border border-rule bg-ink-raised px-4 py-2 font-mono text-[12.5px] tracking-tight text-paper transition-colors hover:border-ochre hover:text-ochre"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )
          case 'duo':
            return (
              <div key={i} className="grid gap-px overflow-hidden rounded-lg bg-rule md:grid-cols-2">
                {(b.v as { k: string; d: string }[]).map((c, j) => (
                  <div key={j} className="bg-ink-raised p-6">
                    <p className="font-mono text-[12px] tracking-[0.14em] text-ochre uppercase">{c.k}</p>
                    {c.d && (
                      <p className="mt-3 text-[15px] leading-relaxed whitespace-pre-line text-paper">{c.d}</p>
                    )}
                  </div>
                ))}
              </div>
            )
          case 'score': {
            const s = b.v as { name: string; value: string; sub?: string }
            return (
              <div key={i} className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-rule pb-4">
                <span className="font-display text-[clamp(1.4rem,2.6vw,2.1rem)] font-semibold text-paper">
                  {s.name}
                </span>
                {s.value && <span className="font-mono text-lg text-ochre">{s.value}</span>}
                {s.sub && <span className="font-mono text-[13px] text-paper-dim">{s.sub}</span>}
              </div>
            )
          }
          case 'kv':
            return (
              <dl key={i} className="max-w-lg">
                {(b.v as [string, string][]).map(([k, v], j) => (
                  <div key={j} className="flex items-baseline gap-4 border-b border-rule/60 py-2.5">
                    <dt className="font-mono text-[13px] tracking-tight text-paper-dim">{k}</dt>
                    <span className="h-px flex-1 bg-rule/60" />
                    <dd className="text-[15px] text-paper">{v}</dd>
                  </div>
                ))}
              </dl>
            )
          case 'scale':
            return (
              <div key={i} className="grid max-w-md gap-1.5">
                {(b.v as [string, string][]).map(([dot, stars], j) => (
                  <div
                    key={j}
                    className="flex items-center gap-4 rounded-md bg-ink-raised px-4 py-2"
                    style={{ width: `${100 - j * 11}%` }}
                  >
                    <span>{dot}</span>
                    <span className="text-[15px] tracking-widest">{stars}</span>
                  </div>
                ))}
              </div>
            )
          case 'timeline':
            return (
              <div key={i} className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[13px]">
                {(b.v as string[]).map((y, j, arr) => (
                  <span key={j} className="flex items-center gap-3">
                    <span className="text-paper">{y}</span>
                    {j < arr.length - 1 && <span className="text-ochre">→</span>}
                  </span>
                ))}
              </div>
            )
          case 'memories':
            return (
              <div key={i} className="grid gap-0 border-l border-rule pl-6">
                {(b.v as [string, string][]).map(([year, text], j) => (
                  <div key={j} className="relative py-3">
                    <span className="absolute top-[1.35rem] -left-[1.65rem] h-1.5 w-1.5 rounded-full bg-ochre" />
                    <p className="font-mono text-[12px] tracking-[0.14em] text-paper-dim">{year}</p>
                    <p className="mt-1 font-sans text-[17px] text-paper italic">{text}</p>
                  </div>
                ))}
              </div>
            )
          case 'phases':
            return (
              <div key={i} className="grid gap-px overflow-hidden rounded-lg bg-rule sm:grid-cols-2 xl:grid-cols-5">
                {(b.v as { k: string; items: string[] }[]).map((p, j) => (
                  <div key={j} className="flex flex-col gap-3 bg-ink-raised p-5">
                    <p className="font-mono text-[12px] tracking-[0.14em] text-ochre">{p.k}</p>
                    <ul className="grid gap-1.5">
                      {p.items.map((it, k) => (
                        <li key={k} className="text-[14px] leading-snug text-paper">
                          {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )
          case 'chain':
            return (
              <div key={i} className="grid max-w-2xl gap-0">
                {(b.v as string[]).map((item, j, arr) => (
                  <div key={j}>
                    <p
                      className="font-display text-[clamp(1rem,1.9vw,1.5rem)] text-paper"
                      style={{ opacity: 0.55 + (j / (arr.length - 1)) * 0.45 }}
                    >
                      {item}
                    </p>
                    {j < arr.length - 1 && <span className="my-1 block text-ochre">↓</span>}
                  </div>
                ))}
              </div>
            )
          case 'pre':
            return (
              <pre
                key={i}
                className="quiet-scroll overflow-x-auto rounded-lg border border-rule bg-ink-raised p-5 font-mono text-[13px] leading-relaxed text-paper"
              >
                {b.v}
              </pre>
            )
          default:
            return null
        }
      })}
    </>
  )
}

export default function App() {
  const [index, setIndex] = useState(0)
  const total = deck.length

  const go = useCallback(
    (n: number) => setIndex((i) => Math.min(total - 1, Math.max(0, n))),
    [total],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') go(index + 1)
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(index - 1)
      if (e.key === 'Home') go(0)
      if (e.key === 'End') go(total - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, go, total])

  const slide = deck[index]

  return (
    <div className="flex min-h-screen flex-col bg-ink text-paper">
      {/* topo */}
      <header className="flex items-center justify-between gap-4 border-b border-rule px-6 py-4 md:px-12">
        <p className="font-display text-[15px] font-semibold tracking-tight">{deckTitle}</p>
        <p className="font-mono text-[12px] tracking-[0.16em] text-paper-dim uppercase">
          {slide.section}
        </p>
      </header>

      {/* barra de progresso */}
      <div className="h-px w-full bg-rule">
        <div
          className="h-px bg-ochre transition-[width] duration-500 ease-out"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      {/* slide */}
      <main className="quiet-scroll flex-1 overflow-y-auto">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-10 md:px-12 md:py-16 lg:grid-cols-[8rem_1fr] lg:gap-16">
          <aside className="flex items-start gap-4 lg:sticky lg:top-8 lg:flex-col lg:gap-6">
            <span className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none font-semibold text-rule tabular-nums">
              {pad(index + 1)}
            </span>
            <span className="text-3xl leading-none opacity-80">{slide.mark}</span>
          </aside>

          <section key={index} className="slide-rise grid content-start gap-6 pb-4">
            <Blocks blocks={slide.blocks} />
          </section>
        </div>
      </main>

      {/* navegação */}
      <footer className="border-t border-rule px-6 py-4 md:px-12">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => go(index - 1)}
              disabled={index === 0}
              className="rounded-full border border-rule px-5 py-2 font-mono text-[12px] tracking-[0.1em] uppercase transition-colors hover:border-ochre hover:text-ochre focus-visible:ring-2 focus-visible:ring-ochre focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-rule disabled:hover:text-paper"
            >
              ← Anterior
            </button>
            <button
              onClick={() => go(index + 1)}
              disabled={index === total - 1}
              className="rounded-full border border-ochre bg-ochre px-5 py-2 font-mono text-[12px] tracking-[0.1em] text-ink uppercase transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-paper focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-30"
            >
              Próximo →
            </button>
          </div>

          <div className="order-3 flex flex-wrap items-center gap-1.5 md:order-2">
            {deck.map((s, i) => (
              <button
                key={i}
                onClick={() => go(i)}
                aria-label={`Ir para o slide ${i + 1}: ${s.section}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all focus-visible:ring-2 focus-visible:ring-ochre focus-visible:outline-none ${
                  i === index ? 'w-7 bg-ochre' : 'w-1.5 bg-rule hover:bg-paper-dim'
                }`}
              />
            ))}
          </div>

          <p className="order-2 font-mono text-[12px] text-paper-dim tabular-nums md:order-3">
            {pad(index + 1)} / {pad(total)}
          </p>
        </div>
      </footer>
    </div>
  )
}
