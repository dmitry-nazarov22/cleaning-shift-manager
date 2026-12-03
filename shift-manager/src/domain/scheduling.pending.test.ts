import { describe, expect, test } from 'vitest'
import { createDemoData } from '../data/demoData'
import { assignReplacement, getStats } from './scheduling'

// Expected RED: real assertions, no skip/fails markers. Each test becomes a normal
// regression test (rename the file) when its contract is implemented.
describe('pending scheduling contracts', () => {
  test('assignment updates ownership and open-shift statistics without mutating input', () => {
    const state = createDemoData()
    const before = structuredClone(state)
    const next = assignReplacement(state, 'lobby', 'sara')
    expect(next.shifts.find(s => s.id === 'lobby')?.employeeId).toBe('sara')
    expect(getStats(next)).toEqual({ total: 5, open: 0, completed: 1 })
    expect(getStats(state).open).toBe(1)
    expect(state).toEqual(before)
  })
  test('rejects invalid assignments, unknown IDs and changes to completed shifts', () => {
    const state = createDemoData()
    // .not requires a domain rejection, not the scaffold NotImplementedError.
    expect(() => assignReplacement(state, 'lobby', 'olli')).toThrow('Employee unavailable')
    expect(() => assignReplacement(state, 'missing', 'sara')).toThrow('Unknown shift')
    expect(() => assignReplacement(state, 'lobby', 'missing')).toThrow('Unknown employee')
    expect(() => assignReplacement(state, 'clinic', 'sara')).toThrow('Shift completed')
    state.shifts.find(s => s.id === 'shop')!.end = '11:00'
    expect(() => assignReplacement(state, 'shop', 'anna')).toThrow('Overlapping shift')
  })
})
