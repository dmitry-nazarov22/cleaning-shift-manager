import { useEffect, useRef } from 'react'
import type { Schedule, Shift } from '../domain/models'
import { getShiftDetails } from '../data/shiftDetails'
import { getShiftCostEstimate } from '../domain/shiftDetails'

interface Props {
    state: Schedule
    shift: Shift
    onClose: () => void
    onReplace: () => void
}

const currencyFormat = new Intl.NumberFormat('fi-FI', { style: 'currency', currency: 'EUR' })
const numberFormat = new Intl.NumberFormat('fi-FI', { maximumFractionDigits: 2 })

export function ShiftDetailsCard({ state, shift, onClose, onReplace }: Props) {
    const closeButton = useRef<HTMLButtonElement>(null)
    const employee = state.employees.find((item) => item.id === shift.employeeId)
    const details = getShiftDetails(shift.id)
    const estimate = details ? getShiftCostEstimate(shift, details) : null
    const completed = shift.status === 'completed'
    const open = !completed && shift.employeeId === null
    const status = completed ? 'Valmis' : employee ? 'Vahvistettu' : 'Avoin'
    const dateLabel = shift.date.split('-').reverse().map(Number).join('.')

    useEffect(() => {
        closeButton.current?.focus()
    }, [])

    return (
        <section
            id="shift-details"
            className="context-panel shift-details-panel"
            aria-label="Työvuoron tiedot"
            onKeyDown={(event) => {
                if (event.key === 'Escape') onClose()
            }}
        >
            <div className="panel-heading">
                <p className="eyebrow">Työvuoron tiedot</p>
                <button
                    ref={closeButton}
                    className="quiet"
                    onClick={onClose}
                    aria-label="Sulje vuoron tiedot"
                >
                    Sulje ×
                </button>
            </div>
            <h2>{shift.site}</h2>
            <span className={`badge ${completed ? 'success' : open ? 'warning' : 'neutral'}`}>
                {status}
            </span>

            <dl className="details-list details-section">
                <div>
                    <dt>Päivä</dt>
                    <dd>{dateLabel}</dd>
                </div>
                <div>
                    <dt>Aika</dt>
                    <dd>
                        {shift.start}–{shift.end}
                    </dd>
                </div>
                {estimate && (
                    <div>
                        <dt>Kesto</dt>
                        <dd>{numberFormat.format(estimate.durationMinutes / 60)} h</dd>
                    </div>
                )}
                <div>
                    <dt>Työntekijä</dt>
                    <dd>{employee?.name ?? 'Ilman työntekijää'}</dd>
                </div>
            </dl>

            {details && estimate ? (
                <>
                    <div className="details-section">
                        <h3>Kohde</h3>
                        <dl className="details-list">
                            <div>
                                <dt>Osoite</dt>
                                <dd>{details.address}</dd>
                            </div>
                            <div>
                                <dt>Palvelu</dt>
                                <dd>{details.service}</dd>
                            </div>
                            <div>
                                <dt>Pinta-ala</dt>
                                <dd>{numberFormat.format(details.areaSquareMeters)} m²</dd>
                            </div>
                        </dl>
                    </div>
                    <div className="details-section">
                        <h3>Työohje</h3>
                        <p>{details.instructions}</p>
                    </div>
                    <div className="details-section">
                        <h3>Kustannusarvio</h3>
                        <dl className="details-list">
                            <div>
                                <dt>Tuntikustannus</dt>
                                <dd>
                                    {currencyFormat.format(details.hourlyLaborCostCents / 100)} / h
                                </dd>
                            </div>
                            <div>
                                <dt>Työvoima</dt>
                                <dd>{currencyFormat.format(estimate.laborCostCents / 100)}</dd>
                            </div>
                            <div>
                                <dt>Tarvikkeet</dt>
                                <dd>{currencyFormat.format(estimate.materialsCostCents / 100)}</dd>
                            </div>
                            <div className="details-total">
                                <dt>Yhteensä</dt>
                                <dd>{currencyFormat.format(estimate.totalCostCents / 100)}</dd>
                            </div>
                            <div>
                                <dt>Laskutusarvio</dt>
                                <dd>{currencyFormat.format(details.billingAmountCents / 100)}</dd>
                            </div>
                        </dl>
                        <p className="details-note">Kuvitteelliset arviot · alv 0 %.</p>
                    </div>
                </>
            ) : (
                <p className="details-section">Kohteen lisätietoja ei ole saatavilla.</p>
            )}

            {open && (
                <button
                    className="primary"
                    onClick={onReplace}
                    aria-label={`Etsi sijainen vuorolle ${shift.site}`}
                >
                    Etsi sijainen
                </button>
            )}
        </section>
    )
}
