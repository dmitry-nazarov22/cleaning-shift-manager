import type { Schedule, Shift } from '../domain/models'

interface Props {
    state: Schedule
    onDetails: (shift: Shift, trigger: HTMLElement) => void
    selectedDetailsId: string | null
    onReplace: (shift: Shift, trigger: HTMLButtonElement) => void
}
export function ShiftList({ state, onDetails, selectedDetailsId, onReplace }: Props) {
    return (
        <div className="shift-list">
            {state.shifts.map((shift) => {
                const employee = state.employees.find((e) => e.id === shift.employeeId)
                const completed = shift.status === 'completed'
                return (
                    <article
                        className="shift-row"
                        key={shift.id}
                        aria-label={shift.site}
                        tabIndex={-1}
                        onClick={(event) => {
                            if (event.target instanceof Element && event.target.closest('button'))
                                return
                            onDetails(shift, event.currentTarget)
                        }}
                    >
                        <div className="shift-time">
                            {shift.start}
                            <span>– {shift.end}</span>
                        </div>
                        <div className="shift-site">
                            <h3>
                                <button
                                    className="shift-title-button"
                                    aria-label={`Näytä vuoron tiedot: ${shift.site}`}
                                    aria-expanded={selectedDetailsId === shift.id}
                                    aria-controls={
                                        selectedDetailsId === shift.id ? 'shift-details' : undefined
                                    }
                                    onClick={(event) => onDetails(shift, event.currentTarget)}
                                >
                                    {shift.site}
                                </button>
                            </h3>
                            <p>Siivous · Tampere</p>
                        </div>
                        <div className="shift-person">{employee?.name ?? 'Ilman työntekijää'}</div>
                        <span
                            className={`badge ${completed ? 'success' : employee ? 'neutral' : 'warning'}`}
                        >
                            {completed ? 'Valmis' : employee ? 'Vahvistettu' : 'Avoin'}
                        </span>
                        {!completed && shift.employeeId === null && (
                            <button
                                className="quiet"
                                aria-label={`Etsi sijainen: ${shift.site}`}
                                onClick={(event) => onReplace(shift, event.currentTarget)}
                            >
                                Etsi sijainen <span aria-hidden="true">↗</span>
                            </button>
                        )}
                    </article>
                )
            })}
        </div>
    )
}
