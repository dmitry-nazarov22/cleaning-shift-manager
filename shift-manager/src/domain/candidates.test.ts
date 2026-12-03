import { describe, expect, test } from 'vitest'
import { createDemoData } from '../data/demoData'
import { canAssign, getAssignedMinutes, rankCandidates } from './scheduling'

describe('replacement eligibility and ranking', () => {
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
        for (const [start, end] of [
            ['09:00', '11:00'],
            ['07:00', '11:00'],
            ['08:30', '09:00'],
            ['08:00', '10:00']
        ]) {
            expect(canAssign(state, 'mika', { ...state.shifts[0], start, end })).toBe(false)
        }
    })
    test('adjacent shifts are allowed on either side under simplified rules', () => {
        const state = createDemoData()
        expect(canAssign(state, 'mika', { ...state.shifts[0], start: '10:00', end: '13:00' })).toBe(
            true
        )
        expect(canAssign(state, 'mika', { ...state.shifts[0], start: '06:00', end: '08:00' })).toBe(
            true
        )
    })
    test('same time on a different date does not overlap', () => {
        const state = createDemoData()
        expect(
            canAssign(state, 'mika', {
                ...state.shifts[0],
                date: '2026-12-05',
                start: '08:00',
                end: '10:00'
            })
        ).toBe(true)
    })
    test('no candidate leaves the shift open', () => {
        const state = createDemoData()
        state.employees.forEach((e) => {
            e.available = false
        })
        const shift = state.shifts.find((s) => s.id === 'lobby')!
        expect(rankCandidates(state, shift)).toEqual([])
        expect(shift.employeeId).toBeNull()
    })
    test('ranks eligible employees by assigned hours on the target day, then name', () => {
        const state = createDemoData()
        state.employees.find((e) => e.id === 'anna')!.available = false
        expect(rankCandidates(state, state.shifts[4]).map((e) => e.id)).toEqual(['sara', 'mika'])
        state.employees.push({ id: 'aada', name: 'Aada Demo', available: true })
        expect(rankCandidates(state, state.shifts[4]).map((e) => e.id)).toEqual([
            'aada',
            'sara',
            'mika'
        ])
    })
    test('unknown employees and completed target shifts are ineligible', () => {
        const state = createDemoData()
        expect(canAssign(state, 'missing', state.shifts[4])).toBe(false)
        expect(canAssign(state, 'sara', state.shifts[3])).toBe(false)
        expect(rankCandidates(state, state.shifts[3])).toEqual([])
    })
    test('the target shift does not conflict with itself but completed work can conflict', () => {
        const state = createDemoData()
        expect(canAssign(state, 'mika', state.shifts[2])).toBe(true)
        expect(canAssign(state, 'anna', { ...state.shifts[4], start: '07:00', end: '09:00' })).toBe(
            false
        )
    })
    test('workload includes completed work, exact minutes and only the target date without mutating state', () => {
        const state = createDemoData()
        state.shifts = [
            { ...state.shifts[3], start: '06:00', end: '06:30' },
            { ...state.shifts[2], start: '08:00', end: '08:15' },
            { ...state.shifts[1], date: '2026-12-05' },
            state.shifts[4]
        ]
        const before = structuredClone(state)
        expect(getAssignedMinutes(state, 'anna', '2026-12-04')).toBe(30)
        expect(getAssignedMinutes(state, 'mika', '2026-12-04')).toBe(15)
        expect(rankCandidates(state, state.shifts[3]).map((e) => e.id)).toEqual([
            'sara',
            'mika',
            'anna'
        ])
        expect(state).toEqual(before)
    })
})
