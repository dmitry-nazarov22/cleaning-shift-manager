import { expect, test } from 'vitest'
import { createDemoData } from '../data/demoData'
import { getShiftDetails } from '../data/shiftDetails'
import { getShiftCostEstimate } from './shiftDetails'

test('every demo shift has fictional location, service, work instructions and cost data', () => {
    for (const shift of createDemoData().shifts) {
        const details = getShiftDetails(shift.id)
        expect(details).toBeDefined()
        expect(details?.address).toBeTruthy()
        expect(details?.service).toBeTruthy()
        expect(details?.instructions).toBeTruthy()
        expect(details?.areaSquareMeters).toBeGreaterThan(0)
        expect(details?.hourlyLaborCostCents).toBeGreaterThanOrEqual(0)
        expect(details?.materialsCostCents).toBeGreaterThanOrEqual(0)
        expect(details?.billingAmountCents).toBeGreaterThanOrEqual(0)
    }
    for (const id of ['missing', '__proto__', 'toString']) {
        expect(getShiftDetails(id)).toBeUndefined()
    }
})

test('cost estimate uses shift duration and separates labor, materials and total', () => {
    const shift = createDemoData().shifts[0]
    const details = getShiftDetails(shift.id)!
    expect(getShiftCostEstimate(shift, details)).toEqual({
        durationMinutes: 180,
        laborCostCents: 7200,
        materialsCostCents: 800,
        totalCostCents: 8000
    })
})

test('partial hours use minutes and cost is rounded once to whole cents', () => {
    const shift = { ...createDemoData().shifts[0], start: '10:00', end: '10:17' }
    const details = {
        ...getShiftDetails(shift.id)!,
        hourlyLaborCostCents: 2450,
        materialsCostCents: 0
    }
    expect(getShiftCostEstimate(shift, details)).toEqual({
        durationMinutes: 17,
        laborCostCents: 694,
        materialsCostCents: 0,
        totalCostCents: 694
    })
})
