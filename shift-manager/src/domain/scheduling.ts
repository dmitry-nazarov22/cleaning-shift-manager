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
export function canAssign(_state: Schedule, _employeeId: string, _shift: Shift): boolean {
  throw new NotImplementedError('canAssign')
}
export function rankCandidates(_state: Schedule, _shift: Shift): Employee[] {
  throw new NotImplementedError('rankCandidates')
}
export function assignReplacement(_state: Schedule, _shiftId: string, _employeeId: string): Schedule {
  throw new NotImplementedError('assignReplacement')
}
export function getStats(_state: Schedule): ScheduleStats {
  throw new NotImplementedError('getStats')
}
