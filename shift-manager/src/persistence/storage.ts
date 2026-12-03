import type { Employee, Schedule, Shift } from '../domain/models'
import { createDemoData } from '../data/demoData'

export const STORAGE_KEY = 'vuoro:demo:v1'

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
}
function isText(value: unknown): value is string {
    return typeof value === 'string' && value.trim().length > 0
}
function isEmployee(value: unknown): value is Employee {
    return (
        isRecord(value) &&
        isText(value.id) &&
        isText(value.name) &&
        typeof value.available === 'boolean'
    )
}
function isDate(value: unknown): value is string {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false
    const date = new Date(`${value}T00:00:00Z`)
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}
function isTime(value: unknown): value is string {
    return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value)
}
function isShift(value: unknown): value is Shift {
    return (
        isRecord(value) &&
        isText(value.id) &&
        isText(value.site) &&
        isDate(value.date) &&
        isTime(value.start) &&
        isTime(value.end) &&
        value.start < value.end &&
        (value.status === 'pending' || value.status === 'completed') &&
        (value.employeeId === null || isText(value.employeeId))
    )
}
function isSchedule(value: unknown): value is Schedule {
    if (!isRecord(value) || !Array.isArray(value.employees) || !Array.isArray(value.shifts))
        return false
    if (!value.employees.every(isEmployee) || !value.shifts.every(isShift)) return false
    const employees = value.employees as Employee[]
    const shifts = value.shifts as Shift[]
    const employeeIds = new Set(employees.map((employee) => employee.id))
    return (
        employeeIds.size === employees.length &&
        new Set(shifts.map((shift) => shift.id)).size === shifts.length &&
        shifts.every((shift) => shift.employeeId === null || employeeIds.has(shift.employeeId))
    )
}

// Write errors intentionally reach the caller: the UI keeps working in memory
// while telling the user that these changes will not survive a refresh.
export function saveSchedule(state: Schedule): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function loadSchedule(): Schedule {
    try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored !== null) {
            const parsed: unknown = JSON.parse(stored)
            if (isSchedule(parsed)) return parsed
        }
    } catch {
        // Missing access, malformed JSON and older schemas use the fictional seed.
    }
    return createDemoData()
}

export function resetSchedule(): Schedule {
    const state = createDemoData()
    saveSchedule(state)
    return state
}
