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
