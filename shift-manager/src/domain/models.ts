export interface Employee {
    id: string
    name: string
    available: boolean
}

export interface Shift {
    id: string
    site: string
    date: string
    start: string
    end: string
    status: 'pending' | 'completed'
    employeeId: string | null
}

export interface Schedule {
    employees: Employee[]
    shifts: Shift[]
}

export interface ScheduleStats {
    total: number
    open: number
    completed: number
}

export interface ShiftDetails {
    address: string
    service: string
    areaSquareMeters: number
    hourlyLaborCostCents: number
    materialsCostCents: number
    billingAmountCents: number
    instructions: string
}

export interface ShiftCostEstimate {
    durationMinutes: number
    laborCostCents: number
    materialsCostCents: number
    totalCostCents: number
}
