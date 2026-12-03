import type { Schedule, Shift } from '../domain/models'

interface Props {
    state: Schedule
    onReplace: (shift: Shift, trigger: HTMLButtonElement) => void
}
export function ShiftList({ state, onReplace }: Props) {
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
                    >
                        <div className="shift-time">
                            {shift.start}
                            <span>– {shift.end}</span>
                        </div>
                        <div className="shift-site">
                            <h3>{shift.site}</h3>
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
