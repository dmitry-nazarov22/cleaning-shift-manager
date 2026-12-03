import type { Schedule, ScheduleStats, Shift, Employee } from './models'

export class NotImplementedError extends Error {
  constructor(feature: string) { super(`Not implemented: ${feature}`); this.name = 'NotImplementedError' }
}

// Tomorrow: implement these contracts against scheduling.pending.test.ts.
export function markAbsent(_state: Schedule, _employeeId: string): Schedule {
  throw new NotImplementedError('markAbsent')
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
