import { afterEach, expect, test, vi } from 'vitest'
import { createDemoData } from '../data/demoData'
import { loadSchedule, resetSchedule, saveSchedule, STORAGE_KEY } from './storage'

afterEach(() => vi.restoreAllMocks())

test('persists edited state through a serialized storage round trip', () => {
    const state = createDemoData()
    state.shifts[4].employeeId = 'sara'
    saveSchedule(state)
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual(state)
    expect(loadSchedule()).toEqual(state)
})
test('reset restores a fresh seed and replaces saved changes', () => {
    const state = createDemoData()
    state.employees[0].available = false
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    expect(resetSchedule()).toEqual(createDemoData())
    expect(loadSchedule()).toEqual(createDemoData())
})
test('missing, corrupt and structurally invalid storage falls back to seed', () => {
    expect(loadSchedule()).toEqual(createDemoData())
    for (const value of ['not-json', '{}', '{"employees":[],"shifts":[{}]}']) {
        localStorage.setItem(STORAGE_KEY, value)
        expect(loadSchedule()).toEqual(createDemoData())
    }
})

test.each([
    'duplicate employee',
    'duplicate shift',
    'unknown employee',
    'invalid date',
    'invalid time',
    'reversed interval',
    'invalid availability'
])('rejects saved data with %s', (invalid) => {
    const state = createDemoData()
    if (invalid === 'duplicate employee') state.employees.push({ ...state.employees[0] })
    if (invalid === 'duplicate shift') state.shifts.push({ ...state.shifts[0] })
    if (invalid === 'unknown employee') state.shifts[0].employeeId = 'missing'
    if (invalid === 'invalid date') state.shifts[0].date = '2026-02-30'
    if (invalid === 'invalid time') state.shifts[0].start = '25:00'
    if (invalid === 'reversed interval') state.shifts[0].end = '09:00'
    const serialized = JSON.parse(JSON.stringify(state))
    if (invalid === 'invalid availability') serialized.employees[0].available = 'yes'
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serialized))
    expect(loadSchedule()).toEqual(createDemoData())
})
test('blocked reads fall back to a fresh seed without crashing', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new DOMException('Blocked', 'SecurityError')
    })
    const state = loadSchedule()
    expect(state).toEqual(createDemoData())
    state.employees[0].available = false
    expect(loadSchedule()).toEqual(createDemoData())
})
test('write failures are reported to the caller so the UI can warn the user', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new DOMException('Full', 'QuotaExceededError')
    })
    expect(() => saveSchedule(createDemoData())).toThrow('Full')
    expect(() => resetSchedule()).toThrow('Full')
})
test('reset preserves unrelated browser storage', () => {
    localStorage.setItem('another-app', 'keep')
    resetSchedule()
    expect(localStorage.getItem('another-app')).toBe('keep')
})
