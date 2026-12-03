import { describe, expect, test } from 'vitest'
import { createDemoData } from '../data/demoData'
import { assignReplacement, canAssign, getStats, markAbsent, rankCandidates } from './scheduling'

// Expected RED: real assertions, no skip/fails markers. Each test becomes a normal
// regression test (rename the file) when its contract is implemented.
describe('pending scheduling contracts', () => {
  test('absence releases every pending shift and preserves completed history without mutating input', () => {
    const state = createDemoData()
    const before = structuredClone(state)
    const next = markAbsent(state, 'anna')
    expect(next.employees.find(e => e.id === 'anna')?.available).toBe(false)
    expect(next.shifts.filter(s => s.status === 'pending' && s.employeeId === 'anna')).toEqual([])
    expect(next.shifts.find(s => s.id === 'clinic')).toEqual(before.shifts.find(s => s.id === 'clinic'))
    expect(next.shifts.find(s => s.id === 'shop')).toEqual(before.shifts.find(s => s.id === 'shop'))
    expect(state).toEqual(before)
  })
  test('available employee without conflicts is eligible', () => {
    const state = createDemoData()
    expect(canAssign(state, 'sara', state.shifts[0])).toBe(true)
  })
  test('unavailable employee is ineligible', () => {
    const state = createDemoData()
    expect(canAssign(state, 'olli', state.shifts[0])).toBe(false)
  })
  test('overlap, containment and identical intervals are ineligible', () => {
    const state = createDemoData()
    for (const [start, end] of [['09:00', '11:00'], ['07:00', '11:00'], ['08:30', '09:00'], ['08:00', '10:00']]) {
      expect(canAssign(state, 'mika', { ...state.shifts[0], start, end })).toBe(false)
    }
  })
  test('adjacent shifts are allowed on either side under simplified rules', () => {
    const state = createDemoData()
    expect(canAssign(state, 'mika', { ...state.shifts[0], start: '10:00', end: '13:00' })).toBe(true)
    expect(canAssign(state, 'mika', { ...state.shifts[0], start: '06:00', end: '08:00' })).toBe(true)
  })
  test('same time on a different date does not overlap', () => {
    const state = createDemoData()
    expect(canAssign(state, 'mika', { ...state.shifts[0], date: '2026-12-05', start: '08:00', end: '10:00' })).toBe(true)
  })
  test('no candidate leaves the shift open', () => {
    const state = createDemoData()
    state.employees.forEach(e => { e.available = false })
    const shift = state.shifts.find(s => s.id === 'lobby')!
    expect(rankCandidates(state, shift)).toEqual([])
    expect(shift.employeeId).toBeNull()
  })
  test('ranks eligible employees by assigned hours on the target day, then name', () => {
    const state = createDemoData()
    state.employees.find(e => e.id === 'anna')!.available = false
    expect(rankCandidates(state, state.shifts[4]).map(e => e.id)).toEqual(['sara', 'mika'])
    state.employees.push({ id: 'aada', name: 'Aada Demo', available: true })
    expect(rankCandidates(state, state.shifts[4]).map(e => e.id)).toEqual(['aada', 'sara', 'mika'])
  })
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
