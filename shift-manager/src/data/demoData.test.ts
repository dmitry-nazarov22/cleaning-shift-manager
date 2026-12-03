import { expect, test } from 'vitest'
import { createDemoData, DEMO_DATE } from './demoData'

test('seed has unique IDs, valid assignments, fixed dates and fresh copies', () => {
    const state = createDemoData()
    expect(new Set(state.employees.map((e) => e.id)).size).toBe(state.employees.length)
    expect(new Set(state.shifts.map((s) => s.id)).size).toBe(state.shifts.length)
    for (const shift of state.shifts) {
        expect(shift.date).toBe(DEMO_DATE)
        expect(shift.start < shift.end).toBe(true)
        if (shift.employeeId)
            expect(state.employees.some((e) => e.id === shift.employeeId)).toBe(true)
    }
    state.employees[0].available = false
    expect(createDemoData().employees[0].available).toBe(true)
})
