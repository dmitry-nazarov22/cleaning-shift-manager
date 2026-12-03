import type { Shift, ShiftCostEstimate, ShiftDetails } from './models'

export function getShiftCostEstimate(shift: Shift, details: ShiftDetails): ShiftCostEstimate {
    const [startHour, startMinute] = shift.start.split(':').map(Number)
    const [endHour, endMinute] = shift.end.split(':').map(Number)
    const durationMinutes = (endHour - startHour) * 60 + endMinute - startMinute
    const laborCostCents = Math.round((durationMinutes * details.hourlyLaborCostCents) / 60)

    return {
        durationMinutes,
        laborCostCents,
        materialsCostCents: details.materialsCostCents,
        totalCostCents: laborCostCents + details.materialsCostCents
    }
}
