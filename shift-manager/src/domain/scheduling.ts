import type { Schedule, ScheduleStats, Shift, Employee } from './models'

export class NotImplementedError extends Error {
  constructor(feature: string) { super(`Not implemented: ${feature}`); this.name = 'NotImplementedError' }
}

// Implement remaining contracts against scheduling.pending.test.ts.
export function markAbsent(state: Schedule, employeeId: string): Schedule {
  if (!state.employees.some(employee => employee.id === employeeId)) {
    throw new Error('Unknown employee')
  }
  return {
    ...state,
    employees: state.employees.map(employee =>
      employee.id === employeeId ? { ...employee, available: false } : employee,
    ),
    shifts: state.shifts.map(shift =>
      shift.employeeId === employeeId && shift.status === 'pending'
        ? { ...shift, employeeId: null }
        : shift,
    ),
  }
}
// Demo shifts use zero-padded HH:mm times within one local calendar day.
function toMinutes(time: string): number {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

export function canAssign(state: Schedule, employeeId: string, shift: Shift): boolean {
  const employee = state.employees.find(item => item.id === employeeId)
  if (!employee?.available || shift.status === 'completed') return false

  // Half-open intervals: touching endpoints are allowed. Completed work still
  // occupies its historical time; the target itself is not a competing shift.
  return !state.shifts.some(existing =>
    existing.id !== shift.id &&
    existing.employeeId === employeeId &&
    existing.date === shift.date &&
    toMinutes(existing.start) < toMinutes(shift.end) &&
    toMinutes(shift.start) < toMinutes(existing.end),
  )
}

export function getAssignedMinutes(state: Schedule, employeeId: string, date: string): number {
  return state.shifts.reduce((total, shift) =>
    shift.employeeId === employeeId && shift.date === date
      ? total + toMinutes(shift.end) - toMinutes(shift.start)
      : total,
  0)
}

export function rankCandidates(state: Schedule, shift: Shift): Employee[] {
  return state.employees
    .filter(employee => canAssign(state, employee.id, shift))
    .map(employee => ({ employee, minutes: getAssignedMinutes(state, employee.id, shift.date) }))
    .sort((a, b) => a.minutes - b.minutes || a.employee.name.localeCompare(b.employee.name, 'fi'))
    .map(candidate => candidate.employee)
}
export function assignReplacement(_state: Schedule, _shiftId: string, _employeeId: string): Schedule {
  throw new NotImplementedError('assignReplacement')
}
export function getStats(_state: Schedule): ScheduleStats {
  throw new NotImplementedError('getStats')
}
