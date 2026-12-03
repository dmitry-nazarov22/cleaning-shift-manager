import type { Schedule, ScheduleStats, Shift, Employee } from './models'

export function markAbsent(state: Schedule, employeeId: string): Schedule {
    if (!state.employees.some((employee) => employee.id === employeeId)) {
        throw new Error('Unknown employee')
    }
    return {
        ...state,
        employees: state.employees.map((employee) =>
            employee.id === employeeId ? { ...employee, available: false } : employee
        ),
        shifts: state.shifts.map((shift) =>
            shift.employeeId === employeeId && shift.status === 'pending'
                ? { ...shift, employeeId: null }
                : shift
        )
    }
}
// Demo shifts use zero-padded HH:mm times within one local calendar day.
function toMinutes(time: string): number {
    const [hours, minutes] = time.split(':').map(Number)
    return hours * 60 + minutes
}

export function canAssign(state: Schedule, employeeId: string, shift: Shift): boolean {
    const employee = state.employees.find((item) => item.id === employeeId)
    if (!employee?.available || shift.status === 'completed') return false

    // Half-open intervals: touching endpoints are allowed. Completed work still
    // occupies its historical time; the target itself is not a competing shift.
    return !state.shifts.some(
        (existing) =>
            existing.id !== shift.id &&
            existing.employeeId === employeeId &&
            existing.date === shift.date &&
            toMinutes(existing.start) < toMinutes(shift.end) &&
            toMinutes(shift.start) < toMinutes(existing.end)
    )
}

export function getAssignedMinutes(state: Schedule, employeeId: string, date: string): number {
    return state.shifts.reduce(
        (total, shift) =>
            shift.employeeId === employeeId && shift.date === date
                ? total + toMinutes(shift.end) - toMinutes(shift.start)
                : total,
        0
    )
}

export function rankCandidates(state: Schedule, shift: Shift): Employee[] {
    return state.employees
        .filter((employee) => canAssign(state, employee.id, shift))
        .map((employee) => ({
            employee,
            minutes: getAssignedMinutes(state, employee.id, shift.date)
        }))
        .sort(
            (a, b) => a.minutes - b.minutes || a.employee.name.localeCompare(b.employee.name, 'fi')
        )
        .map((candidate) => candidate.employee)
}
export function assignReplacement(state: Schedule, shiftId: string, employeeId: string): Schedule {
    const shift = state.shifts.find((item) => item.id === shiftId)
    if (!shift) throw new Error('Unknown shift')
    const employee = state.employees.find((item) => item.id === employeeId)
    if (!employee) throw new Error('Unknown employee')
    if (shift.status === 'completed') throw new Error('Shift completed')
    if (!employee.available) throw new Error('Employee unavailable')
    if (!canAssign(state, employeeId, shift)) throw new Error('Overlapping shift')
    if (shift.employeeId !== null) throw new Error('Shift already assigned')

    return {
        ...state,
        shifts: state.shifts.map((item) => (item.id === shiftId ? { ...item, employeeId } : item))
    }
}

export function getStats(state: Schedule): ScheduleStats {
    return {
        total: state.shifts.length,
        open: state.shifts.filter(
            (shift) => shift.status === 'pending' && shift.employeeId === null
        ).length,
        completed: state.shifts.filter((shift) => shift.status === 'completed').length
    }
}
