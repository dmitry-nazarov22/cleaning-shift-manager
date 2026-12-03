import { expect, test } from 'vitest'
import { createDemoData } from '../data/demoData'
import { markAbsent } from './scheduling'

test('absence releases every pending shift and preserves completed history without mutating input', () => {
    const state = createDemoData()
    const before = structuredClone(state)
    const next = markAbsent(state, 'anna')
    expect(next.employees.find((e) => e.id === 'anna')?.available).toBe(false)
    expect(next.shifts.filter((s) => s.status === 'pending' && s.employeeId === 'anna')).toEqual([])
    expect(next.shifts.find((s) => s.id === 'clinic')).toEqual(
        before.shifts.find((s) => s.id === 'clinic')
    )
    expect(next.shifts.find((s) => s.id === 'shop')).toEqual(
        before.shifts.find((s) => s.id === 'shop')
    )
    expect(state).toEqual(before)
})

test('repeating an absence is safe and leaves existing open shifts unchanged', () => {
    const once = markAbsent(createDemoData(), 'anna')
    expect(markAbsent(once, 'anna')).toEqual(once)
    expect(once.shifts.find((s) => s.id === 'lobby')?.employeeId).toBeNull()
})
test('an unknown employee is rejected without changing the schedule', () => {
    const state = createDemoData()
    const before = structuredClone(state)
    expect(() => markAbsent(state, 'missing')).toThrow('Unknown employee')
    expect(state).toEqual(before)
})
