import { useRef, useState } from 'react'
import { createDemoData } from './data/demoData'
import { markAbsent } from './domain/scheduling'
import type { Schedule, Shift } from './domain/models'
import { ShiftList } from './components/ShiftList'
import { EmployeeList } from './components/EmployeeList'
import { ReplacementPanel } from './components/ReplacementPanel'
import './App.css'

export default function App({ initialState }: { initialState?: Schedule }) {
  const [state, setState] = useState(() => initialState ?? createDemoData())
  const [notice, setNotice] = useState('')
  const [view, setView] = useState<'shifts' | 'employees'>('shifts')
  const [selectedShift, setSelectedShift] = useState<Shift | null>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const openCount = state.shifts.filter(shift => !shift.employeeId && shift.status === 'pending').length
  const completedCount = state.shifts.filter(shift => shift.status === 'completed').length
  const closePanel = () => { setSelectedShift(null); trigger.current?.focus() }

  const handleAbsence = (employeeId: string) => {
    const employee = state.employees.find(item => item.id === employeeId)
    if (!employee) return
    const pendingCount = state.shifts.filter(shift => shift.employeeId === employeeId && shift.status === 'pending').length
    const confirmed = window.confirm(`Merkitäänkö ${employee.name} poissaolevaksi?\n\nVapautettavia odottavia työvuoroja: ${pendingCount}. Valmistuneet vuorot säilyvät ennallaan.`)
    if (!confirmed) return
    setState(current => markAbsent(current, employeeId))
    setNotice(`${employee.name} merkitty poissaolevaksi`)
  }

  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#main">vuoro<span>.</span></a><span className="brand-caption">Siivouspalveluiden työnjohto</span><span className="demo-label">Kuvitteellinen demo</span></header>
    <nav aria-label="Päänavigaatio">
      <button aria-current={view === 'shifts' ? 'page' : undefined} onClick={() => { setView('shifts'); setSelectedShift(null) }}>Työvuorot</button>
      <button aria-current={view === 'employees' ? 'page' : undefined} onClick={() => { setView('employees'); setSelectedShift(null) }}>Työntekijät</button>
    </nav>
    <main id="main">
      <div className="page-heading"><div><p className="eyebrow">Perjantai 4. joulukuuta 2026</p><h1>{view === 'shifts' ? 'Työvuorot' : 'Työntekijät'}</h1><p>Päivän työt. Selkeä kokonaiskuva.</p></div><button disabled title="Demon palautus toteutetaan seuraavaksi">Palauta demo</button></div>
      <div className="stats" aria-label="Päivän yhteenveto">
        <div><span>Vuoroja tänään</span><strong>{state.shifts.length}</strong></div>
        <div><span>Avoimet vuorot</span><strong className="warning-text" aria-label="Avoimet vuorot">{openCount}</strong></div>
        <div><span>Valmiit vuorot</span><strong aria-label="Valmiit vuorot">{completedCount}</strong></div>
      </div>
      <div className="workspace">
        <section className="content-panel" aria-label={view === 'shifts' ? 'Päivän työvuorot' : 'Työntekijäluettelo'}>
          <div className="section-heading"><h2>{view === 'shifts' ? 'Päivän työvuorot' : 'Tiimi'}</h2><span>{view === 'shifts' ? `${state.shifts.length} vuoroa` : `${state.employees.length} työntekijää`}</span></div>
          {view === 'shifts' ? <ShiftList state={state} onReplace={(shift, element) => { trigger.current = element; setSelectedShift(shift) }} /> : <EmployeeList employees={state.employees} onAbsent={handleAbsence} />}
        </section>
        {selectedShift && <ReplacementPanel key={selectedShift.id} state={state} shift={selectedShift} onClose={closePanel} />}
      </div>
      <p className="scaffold-note" role="status">{notice || 'Merkitse poissaolo Työntekijät-näkymässä. Sijaisen vahvistus ja tallennus toteutetaan seuraavaksi.'}</p>
    </main>
    <footer>Vuoro — työnjohdon minidemo<span>Kaikki henkilöt ja kohteet ovat kuvitteellisia.</span></footer>
  </div>
}
