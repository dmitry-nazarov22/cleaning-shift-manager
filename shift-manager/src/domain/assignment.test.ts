import { describe, expect, test } from 'vitest'
import { createDemoData } from '../data/demoData'
import { assignReplacement, getStats } from './scheduling'

describe('replacement assignment', () => {
    test('assignment updates ownership and open-shift statistics without mutating input', () => {
        const state = createDemoData()
        const before = structuredClone(state)
        const next = assignReplacement(state, 'lobby', 'sara')
        expect(next.shifts.find((s) => s.id === 'lobby')?.employeeId).toBe('sara')
        expect(getStats(next)).toEqual({ total: 5, open: 0, completed: 1 })
        expect(getStats(state).open).toBe(1)
        expect(state).toEqual(before)
    })
    test('rejects invalid assignments, unknown IDs and changes to completed shifts', () => {
        const state = createDemoData()
        expect(() => assignReplacement(state, 'lobby', 'olli')).toThrow('Employee unavailable')
        expect(() => assignReplacement(state, 'missing', 'sara')).toThrow('Unknown shift')
        expect(() => assignReplacement(state, 'lobby', 'missing')).toThrow('Unknown employee')
        expect(() => assignReplacement(state, 'clinic', 'sara')).toThrow('Shift completed')
        state.shifts.find((s) => s.id === 'shop')!.end = '11:00'
        expect(() => assignReplacement(state, 'shop', 'anna')).toThrow('Overlapping shift')
    })
})

test('assignment rechecks eligibility after the candidate list was shown', () => {
    const state = createDemoData()
    state.employees.find((e) => e.id === 'sara')!.available = false
    const before = structuredClone(state)
    expect(() => assignReplacement(state, 'lobby', 'sara')).toThrow('Employee unavailable')
    expect(state).toEqual(before)
})
test('a confirmed shift cannot be silently overwritten', () => {
    const assigned = assignReplacement(createDemoData(), 'lobby', 'sara')
    expect(() => assignReplacement(assigned, 'lobby', 'mika')).toThrow('Shift already assigned')
    expect(assigned.shifts.find((s) => s.id === 'lobby')?.employeeId).toBe('sara')
})
test('statistics handle an empty schedule and do not count completed shifts as open', () => {
    expect(getStats({ employees: [], shifts: [] })).toEqual({ total: 0, open: 0, completed: 0 })
    const state = createDemoData()
    state.shifts[3].employeeId = null
    expect(getStats(state)).toEqual({ total: 5, open: 1, completed: 1 })
})
