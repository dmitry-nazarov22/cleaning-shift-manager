import type { Schedule } from '../domain/models'
import { NotImplementedError } from '../domain/scheduling'

export const STORAGE_KEY = 'vuoro:demo:v1'
export function saveSchedule(_state: Schedule): void { throw new NotImplementedError('saveSchedule') }
export function loadSchedule(): Schedule { throw new NotImplementedError('loadSchedule') }
export function resetSchedule(): Schedule { throw new NotImplementedError('resetSchedule') }
