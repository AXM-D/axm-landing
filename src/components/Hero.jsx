import { CTA_LABEL, RADAR } from '../data'
import RadarDemo from './RadarDemo'
import { ArrowRight } from './icons'

export default function Hero() {
  return (
    <section id="inicio" className="band-dark overflow-hidden pb-16 pt-24 sm:pt-36 md:pb-24">
      <div className="wrap grid items-start gap-x-16 gap-y-10 lg:grid-cols-[1.12fr_0.88fr] lg:grid-rows-[auto_1fr] lg:gap-y-8">
        <div className="min-w-0 lg:pt-6">
          <p className="enter flex items-center gap-2.5 text-sm text-muted" style={{ '--n': 0 }}>
            <span className="dot dot-live text-ok" />
            {RADAR.badge}
          </p>
          <h1 className="display enter mt-5 text-[clamp(1.7rem,8.4vw,2.35rem)] sm:text-[3.1rem] lg:text-[2.7rem] xl:text-[3.1rem]" style={{ '--n': 1 }}>
            {RADAR.title}
          </h1>
          <p className="enter mt-6 max-w-[34rem] text-[1.0625rem] leading-relaxed text-muted sm:text-lg" style={{ '--n': 2 }}>
            {RADAR.lead}
          </p>
          <div className="enter mt-8 flex flex-col gap-3 sm:flex-row" style={{ '--n': 3 }}>
            <a href="#contacto" className="btn btn-primary">
              {CTA_LABEL}
              <ArrowRight className="btn-arrow size-4" />
            </a>
            <a href="#radar" className="btn btn-ghost">
              Cómo funciona
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">30 días, hasta 50 proveedores, sin contrato ni tarjeta.</p>
        </div>

        <div className="enter min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1" style={{ '--n': 4 }}>
          <RadarDemo />
        </div>
        <p className="enter max-w-md text-sm leading-relaxed text-dim lg:col-start-1 lg:row-start-2" style={{ '--n': 4 }}>
          {RADAR.name} es de AXM, una startup de datos y seguridad defensiva de Monterrey.{' '}
          <a href="#servicios" className="tlink text-muted">También hace proyectos a medida</a>.
        </p>
      </div>
    </section>
  )
}
