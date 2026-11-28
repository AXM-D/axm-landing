import { CTA_LABEL, RADAR } from '../data'
import useInView from '../hooks/useInView'
import { ArrowRight, ArrowUpRight, Check } from './icons'

/* El producto: problema, cómo funciona (secuencia real, por eso numerada), estado y piloto. */
export default function Radar() {
  const [ref, inView] = useInView({ once: true, threshold: 0.3 })

  return (
    <section id="radar" className="band-light section">
      <div className="wrap">
        <div className="grid gap-x-16 gap-y-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <h2 className="display text-[2rem] sm:text-5xl">{RADAR.problem.title}</h2>
          <p className="max-w-xl text-[1.0625rem] leading-relaxed text-muted">{RADAR.problem.lead}</p>
        </div>

        <dl className="mt-12 grid gap-x-10 gap-y-8 border-t border-line pt-10 md:grid-cols-3">
          {RADAR.problem.items.map((p) => (
            <div key={p.t}>
              <dt className="display-sm text-lg">
                {p.href ? (
                  <a href={p.href} target="_blank" rel="noreferrer" className="tlink inline-flex items-center gap-1">
                    {p.t}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ) : (
                  p.t
                )}
              </dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-muted">{p.d}</dd>
            </div>
          ))}
        </dl>

        <h3 className="display mt-20 text-[1.75rem] sm:text-4xl md:mt-28">Cómo funciona</h3>
        <ol ref={ref} data-inview={inView} className="relative mt-10 grid gap-y-8 md:mt-14 md:grid-cols-4 md:gap-x-8">
          <span aria-hidden="true" className="absolute left-0 right-0 top-[1.125rem] hidden h-px bg-line md:block">
            <span className="draw-line absolute inset-0 bg-fg" />
          </span>
          <span aria-hidden="true" className="absolute bottom-6 left-[1.125rem] top-2 w-px bg-line md:hidden" />
          {RADAR.steps.map((p, i) => (
            <li key={p.t} className="draw-step relative flex gap-4 md:block" style={{ '--n': i }}>
              <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full bg-fg text-sm font-semibold tabular-nums text-on-fg ring-8 ring-bg">{i + 1}</span>
              <div className="md:mt-6">
                <h4 className="display-sm text-lg">{p.t}</h4>
                <p className="mt-2 text-[15px] leading-relaxed text-muted md:max-w-[16rem]">{p.d}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-20 grid gap-x-12 gap-y-10 border-t border-line pt-10 md:mt-28 md:grid-cols-2">
          <div>
            <h3 className="display-sm flex items-center gap-2 text-xl">
              <span aria-hidden="true" className="size-2 rounded-full bg-ok" />
              Ya funciona
            </h3>
            <ul className="mt-4 space-y-2.5">
              {RADAR.today.map((t) => (
                <li key={t} className="flex gap-2.5 text-[15px] leading-relaxed">
                  <Check className="mt-1 size-3.5 shrink-0 text-ok" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="display-sm flex items-center gap-2 text-xl">
              <span aria-hidden="true" className="size-2 rounded-full bg-wait" />
              En construcción
            </h3>
            <ul className="mt-4 space-y-2.5">
              {RADAR.next.map((t) => (
                <li key={t} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
                  <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-wait" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 grid gap-x-12 gap-y-8 rounded-xl border border-line-strong bg-surface p-6 sm:p-8 md:mt-20 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <h3 className="display text-[1.75rem] sm:text-4xl">{RADAR.pilot.title}</h3>
            <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {RADAR.pilot.points.map((t) => (
                <li key={t} className="flex gap-2.5 text-[15px] leading-relaxed">
                  <Check className="mt-1 size-3.5 shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">{RADAR.pilot.after}</p>
          </div>
          <div className="md:justify-self-end">
            <a href="#contacto" className="btn btn-primary w-full sm:w-auto">
              {CTA_LABEL}
              <ArrowRight className="btn-arrow size-4" />
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{RADAR.privacy}</p>
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-dim">{RADAR.disclaimer} Una coincidencia es una alerta para revisar, no una acusación.</p>
      </div>
    </section>
  )
}
