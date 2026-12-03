import type { Schedule } from '../domain/models'

// Fixed fictional demo day. Never inferred from the viewer's clock.
export const DEMO_DATE = '2026-12-04'
export function createDemoData(): Schedule {
    return {
        employees: [
            { id: 'anna', name: 'Anna Aalto', available: true },
            { id: 'mika', name: 'Mika Laine', available: true },
            { id: 'sara', name: 'Sara Niemi', available: true },
            { id: 'olli', name: 'Olli Koski', available: false }
        ],
        shifts: [
            {
                id: 'office',
                site: 'Ratapihankadun toimisto',
                date: DEMO_DATE,
                start: '10:00',
                end: '13:00',
                status: 'pending',
                employeeId: 'anna'
            },
            {
                id: 'school',
                site: 'Koivulan koulu',
                date: DEMO_DATE,
                start: '14:00',
                end: '17:00',
                status: 'pending',
                employeeId: 'anna'
            },
            {
                id: 'shop',
                site: 'Kauppakeskus Aava',
                date: DEMO_DATE,
                start: '08:00',
                end: '10:00',
                status: 'pending',
                employeeId: 'mika'
            },
            {
                id: 'clinic',
                site: 'Klinikka Valo',
                date: DEMO_DATE,
                start: '06:00',
                end: '08:00',
                status: 'completed',
                employeeId: 'anna'
            },
            {
                id: 'lobby',
                site: 'Sataman aula',
                date: DEMO_DATE,
                start: '17:00',
                end: '19:00',
                status: 'pending',
                employeeId: null
            }
        ]
    }
}
