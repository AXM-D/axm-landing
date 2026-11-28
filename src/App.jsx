import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Radar from './components/Radar'
import FreeScan from './components/FreeScan'
import Services from './components/Services'
import Process from './components/Process'
import Engine from './components/Engine'
import Projects from './components/Projects'
import Faq from './components/Faq'
import Contact from './components/Contact'
import Footer from './components/Footer'
import MobileCta from './components/MobileCta'
import { ToastProvider } from './components/Toast'
import { CurrencyProvider } from './components/CurrencyProvider'

export default function App() {
  // El tema elegido (el piloto de Radar o un servicio) llega preseleccionado al email de contacto.
  const [topic, setTopic] = useState('radar')

  return (
    <ToastProvider>
      <CurrencyProvider>
      <a href="#contenido" className="btn btn-primary fixed left-4 top-3 z-50 -translate-y-20 focus-visible:translate-y-0">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Radar />
        <FreeScan />
        <Services onPick={setTopic} />
        <Process />
        <Engine />
        <Projects />
        <Faq />
        <Contact topic={topic} onTopic={setTopic} />
      </main>
      <Footer />
      <MobileCta />
      </CurrencyProvider>
    </ToastProvider>
  )
}
