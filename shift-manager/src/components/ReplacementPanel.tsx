import { useEffect, useRef, useState } from 'react'
import type { Schedule, Shift } from '../domain/models'
import { getAssignedMinutes, rankCandidates } from '../domain/scheduling'

interface Props {
    state: Schedule
    shift: Shift
    onClose: () => void
    onConfirm: (employeeId: string) => string | null
}

export function ReplacementPanel({ state, shift, onClose, onConfirm }: Props) {
    const closeButton = useRef<HTMLButtonElement>(null)
    const [selectedEmployeeId, setSelectedEmployeeId] = useState<string | null>(null)
    const [error, setError] = useState<string | null>(null)
    const candidates = rankCandidates(state, shift)
    const canConfirm = candidates.some((employee) => employee.id === selectedEmployeeId)
    const dateLabel = shift.date.split('-').reverse().map(Number).join('.')
    const hoursFormat = new Intl.NumberFormat('fi-FI', { maximumFractionDigits: 2 })
    useEffect(() => {
        closeButton.current?.focus()
    }, [])

    return (
        <section
            className="context-panel replacement-panel"
            aria-label="Sijaisen valinta"
            onKeyDown={(event) => {
                if (event.key === 'Escape') onClose()
            }}
        >
            <div className="panel-heading">
                <p className="eyebrow">Sijaisen valinta</p>
                <button
                    ref={closeButton}
                    className="quiet"
                    onClick={onClose}
                    aria-label="Sulje sijaisen valinta"
                >
                    Sulje ×
                </button>
            </div>
            <h2>{shift.site}</h2>
            <p>
                {shift.start}–{shift.end} · {dateLabel}
            </p>
            {candidates.length > 0 ? (
                <fieldset className="candidate-list">
                    <legend>Sopivat työntekijät</legend>
                    <p className="candidate-help">
                        Päivän varatut tunnit pienimmästä suurimpaan. Mukana myös valmistuneet
                        vuorot.
                    </p>
                    {candidates.map((employee) => (
                        <label
                            className="candidate-option"
                            key={employee.id}
                        >
                            <input
                                type="radio"
                                name={`replacement-${shift.id}`}
                                value={employee.id}
                                checked={selectedEmployeeId === employee.id}
                                onChange={() => {
                                    setSelectedEmployeeId(employee.id)
                                    setError(null)
                                }}
                            />
                            <span>
                                <span className="candidate-name">{employee.name}</span>
                                <span className="candidate-hours">
                                    {hoursFormat.format(
                                        getAssignedMinutes(state, employee.id, shift.date) / 60
                                    )}
                                    {' h varattu tänään'}
                                </span>
                            </span>
                        </label>
                    ))}
                </fieldset>
            ) : (
                <div
                    className="candidate-empty"
                    role="alert"
                >
                    <h3>Sopivaa sijaista ei löytynyt</h3>
                    <p>Vuoro jää avoimeksi. Tarkista työjärjestelyt.</p>
                </div>
            )}
            {error && (
                <p
                    className="assignment-error"
                    role="alert"
                >
                    {error}
                </p>
            )}
            <button
                className="primary"
                disabled={!canConfirm}
                onClick={() => {
                    if (canConfirm && selectedEmployeeId) setError(onConfirm(selectedEmployeeId))
                }}
            >
                Vahvista sijainen
            </button>
        </section>
    )
}
