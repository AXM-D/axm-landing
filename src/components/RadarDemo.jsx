import { useState } from 'react'
import { RADAR_DEMO } from '../data'

/*
  Pieza central del hero: un tablero de AXM Radar con proveedores ficticios.
  Cada fila se puede abrir para ver por qué salió, de qué fuente y qué hacer.
  El color es estado: rojo revisar ya, ámbar revisar, verde sin pendientes.
*/
const LIGHT = {
  rojo: { label: 'Revisar ya', tone: 'text-bad', dot: 'bg-bad' },
  amarillo: { label: 'Revisar', tone: 'text-wait', dot: 'bg-wait' },
  verde: { label: 'Sin pendientes', tone: 'text-ok', dot: 'bg-ok' },
}

export default function RadarDemo() {
  const [open, setOpen] = useState(0)
  const red = RADAR_DEMO.filter((s) => s.light === 'rojo').length
  const yellow = RADAR_DEMO.filter((s) => s.light === 'amarillo').length

  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-surface">
      <figcaption className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 text-[13px] text-muted sm:px-5">
        <span className="font-medium text-fg">AXM Radar</span>
        <span>Ejemplo con proveedores ficticios</span>
      </figcaption>

      <p className="flex flex-wrap gap-x-4 gap-y-1 border-b border-line px-4 py-3 text-[13px] text-muted sm:px-5">
        <span className="tabular-nums">{RADAR_DEMO.length} proveedores</span>
        <span className="flex items-center gap-1.5 tabular-nums">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-bad" />
          {red} revisar ya
        </span>
        <span className="flex items-center gap-1.5 tabular-nums">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-wait" />
          {yellow} revisar
        </span>
      </p>

      <ul>
        {RADAR_DEMO.map((s, i) => {
          const l = LIGHT[s.light]
          const on = open === i
          return (
            <li key={s.name} className="border-b border-line last:border-b-0">
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`radar-demo-${i}`}
                onClick={() => setOpen(on ? -1 : i)}
                className="flex min-h-12 w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left transition-colors duration-200 hover:bg-surface-2/60 sm:px-5"
              >
                <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${l.dot}`} />
                <span className="min-w-0 flex-1 truncate text-[14.5px] font-medium">{s.name}</span>
                <span className={`shrink-0 text-[13px] font-medium ${l.tone}`}>{l.label}</span>
                <span className="w-8 shrink-0 text-right font-mono text-[13px] tabular-nums text-muted">{s.score}</span>
              </button>
              <div id={`radar-demo-${i}`} hidden={!on} className="swap-in px-4 pb-4 pl-[2.375rem] sm:px-5 sm:pl-[2.625rem]">
                <p className="text-[14px] leading-snug text-fg">{s.reason}</p>
                <p className="mt-2 flex flex-wrap gap-1.5">
                  <span className="rounded-[4px] border border-line-strong px-1.5 py-px font-mono text-[12px] text-fg">{s.source}</span>
                  {s.match && <span className="rounded-[4px] border border-line-strong px-1.5 py-px font-mono text-[12px] text-muted">{s.match}</span>}
                </p>
                <p className="mt-2 text-[13.5px] leading-snug text-muted">{s.todo}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </figure>
  )
}
