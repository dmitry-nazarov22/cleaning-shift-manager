import { useRef, useState } from 'react'
import { createDemoData } from './data/demoData'
import { assignReplacement, getStats, markAbsent } from './domain/scheduling'
import type { Schedule } from './domain/models'
import { ShiftDetailsCard } from './components/ShiftDetailsCard'
import { ShiftList } from './components/ShiftList'
import { EmployeeList } from './components/EmployeeList'
import { ReplacementPanel } from './components/ReplacementPanel'
import { loadSchedule, resetSchedule, saveSchedule } from './persistence/storage'
import './App.css'

export default function App({ initialState }: { initialState?: Schedule }) {
    const [state, setState] = useState(() => initialState ?? loadSchedule())
    const [storageWarning, setStorageWarning] = useState(false)
    const [notice, setNotice] = useState('')
    const [view, setView] = useState<'shifts' | 'employees'>('shifts')
    const [activePanel, setActivePanel] = useState<{
        type: 'details' | 'replacement'
        shiftId: string
    } | null>(null)
    const selectedShift = state.shifts.find((shift) => shift.id === activePanel?.shiftId) ?? null
    const trigger = useRef<HTMLElement | null>(null)
    const heading = useRef<HTMLHeadingElement>(null)
    const { total, open: openCount, completed: completedCount } = getStats(state)
    const closePanel = () => {
        setActivePanel(null)
        trigger.current?.focus()
    }

    const commitSchedule = (next: Schedule) => {
        setState(next)
        try {
            saveSchedule(next)
            setStorageWarning(false)
        } catch {
            setStorageWarning(true)
        }
    }

    const handleReset = () => {
        if (!window.confirm('Palautetaanko alkuperäinen demo? Demoon tehdyt muutokset poistuvat.'))
            return
        try {
            setState(resetSchedule())
            setStorageWarning(false)
        } catch {
            // Reset remains usable in memory even when browser storage is blocked.
            setState(createDemoData())
            setStorageWarning(true)
        }
        setActivePanel(null)
        setView('shifts')
        setNotice('Demo palautettu alkuperäiseen tilaan.')
        heading.current?.focus()
    }

    const handleAbsence = (employeeId: string) => {
        const employee = state.employees.find((item) => item.id === employeeId)
        if (!employee) return
        const pendingCount = state.shifts.filter(
            (shift) => shift.employeeId === employeeId && shift.status === 'pending'
        ).length
        const confirmed = window.confirm(
            `Merkitäänkö ${employee.name} poissaolevaksi?\n\nVapautettavia odottavia työvuoroja: ${pendingCount}. Valmistuneet vuorot säilyvät ennallaan.`
        )
        if (!confirmed) return
        commitSchedule(markAbsent(state, employeeId))
        setNotice(`${employee.name} merkitty poissaolevaksi`)
    }

    const handleAssignment = (employeeId: string): string | null => {
        if (!selectedShift) return 'Valitse ensin työvuoro.'
        try {
            const next = assignReplacement(state, selectedShift.id, employeeId)
            const employee = next.employees.find((item) => item.id === employeeId)!
            commitSchedule(next)
            setNotice(`${employee.name} vahvistettu sijaiseksi: ${selectedShift.site}`)
            setActivePanel(null)
            // The original replacement button disappears after assignment.
            heading.current?.focus()
            return null
        } catch (error) {
            const messages: Record<string, string> = {
                'Unknown shift': 'Työvuoroa ei löytynyt. Avaa sijaisen valinta uudelleen.',
                'Unknown employee': 'Työntekijää ei löytynyt. Valitse toinen sijainen.',
                'Shift completed': 'Valmistuneen vuoron työntekijää ei voi vaihtaa.',
                'Employee unavailable': 'Työntekijä on poissa. Valitse toinen sijainen.',
                'Overlapping shift':
                    'Työntekijällä on päällekkäinen vuoro. Valitse toinen sijainen.',
                'Shift already assigned': 'Vuorolle on jo vahvistettu työntekijä.'
            }
            return (
                (error instanceof Error && messages[error.message]) ||
                'Sijaisen vahvistaminen epäonnistui. Yritä uudelleen.'
            )
        }
    }

    return (
        <div className="app-shell">
            <header className="topbar">
                <a
                    className="brand"
                    href="#main"
                >
                    vuoro<span>.</span>
                </a>
                <span className="brand-caption">Siivouspalveluiden työnjohto</span>
                <span className="demo-label">Kuvitteellinen demo</span>
            </header>
            <nav aria-label="Päänavigaatio">
                <button
                    aria-current={view === 'shifts' ? 'page' : undefined}
                    onClick={() => {
                        setView('shifts')
                        setActivePanel(null)
                    }}
                >
                    Työvuorot
                </button>
                <button
                    aria-current={view === 'employees' ? 'page' : undefined}
                    onClick={() => {
                        setView('employees')
                        setActivePanel(null)
                    }}
                >
                    Työntekijät
                </button>
            </nav>
            <main id="main">
                <div className="page-heading">
                    <div>
                        <p className="eyebrow">Perjantai 4. joulukuuta 2026</p>
                        <h1
                            ref={heading}
                            tabIndex={-1}
                        >
                            {view === 'shifts' ? 'Työvuorot' : 'Työntekijät'}
                        </h1>
                        <p>Päivän työt. Selkeä kokonaiskuva.</p>
                    </div>
                    <button onClick={handleReset}>Palauta demo</button>
                </div>
                <div
                    className="stats"
                    aria-label="Päivän yhteenveto"
                >
                    <div>
                        <span>Vuoroja tänään</span>
                        <strong>{total}</strong>
                    </div>
                    <div>
                        <span>Avoimet vuorot</span>
                        <strong
                            className="warning-text"
                            aria-label="Avoimet vuorot"
                        >
                            {openCount}
                        </strong>
                    </div>
                    <div>
                        <span>Valmiit vuorot</span>
                        <strong aria-label="Valmiit vuorot">{completedCount}</strong>
                    </div>
                </div>
                <div className="workspace">
                    <section
                        className="content-panel"
                        aria-label={view === 'shifts' ? 'Päivän työvuorot' : 'Työntekijäluettelo'}
                    >
                        <div className="section-heading">
                            <h2>{view === 'shifts' ? 'Päivän työvuorot' : 'Tiimi'}</h2>
                            <span>
                                {view === 'shifts'
                                    ? `${state.shifts.length} vuoroa`
                                    : `${state.employees.length} työntekijää`}
                            </span>
                        </div>
                        {view === 'shifts' ? (
                            <ShiftList
                                state={state}
                                selectedDetailsId={
                                    activePanel?.type === 'details'
                                        ? (selectedShift?.id ?? null)
                                        : null
                                }
                                onDetails={(shift, element) => {
                                    trigger.current = element
                                    setActivePanel({ type: 'details', shiftId: shift.id })
                                }}
                                onReplace={(shift, element) => {
                                    trigger.current = element
                                    setActivePanel({ type: 'replacement', shiftId: shift.id })
                                }}
                            />
                        ) : (
                            <EmployeeList
                                employees={state.employees}
                                onAbsent={handleAbsence}
                            />
                        )}
                    </section>
                    {selectedShift && activePanel?.type === 'details' && (
                        <ShiftDetailsCard
                            key={selectedShift.id}
                            state={state}
                            shift={selectedShift}
                            onClose={closePanel}
                            onReplace={() =>
                                setActivePanel({ type: 'replacement', shiftId: selectedShift.id })
                            }
                        />
                    )}
                    {selectedShift && activePanel?.type === 'replacement' && (
                        <ReplacementPanel
                            key={selectedShift.id}
                            state={state}
                            shift={selectedShift}
                            onClose={closePanel}
                            onConfirm={handleAssignment}
                        />
                    )}
                </div>
                {storageWarning && (
                    <p
                        className="storage-warning"
                        role="alert"
                    >
                        Muutoksia ei voitu tallentaa. Ne säilyvät vain tämän sivun avaamisen ajan.
                    </p>
                )}
                <p
                    className="scaffold-note"
                    role="status"
                >
                    {notice ||
                        'Muutokset tallennetaan tähän selaimeen. Palauta demo aloittaaksesi alusta.'}
                </p>
            </main>
            <footer>
                Vuoro — työnjohdon minidemo
                <span>Kaikki henkilöt ja kohteet ovat kuvitteellisia.</span>
            </footer>
        </div>
    )
}
