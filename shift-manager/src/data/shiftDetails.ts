import type { ShiftDetails } from '../domain/models'

// Fictional, read-only site metadata stays separate from saved assignments.
// Existing browser schedules therefore keep their absences and replacements.
const detailsByShiftId: Record<string, ShiftDetails> = {
    office: {
        address: 'Mallikatu 12, 33100 Tampere',
        service: 'Toimistosiivous',
        areaSquareMeters: 240,
        hourlyLaborCostCents: 2400,
        materialsCostCents: 800,
        billingAmountCents: 12000,
        instructions: 'Pyyhi työpinnat, imuroi lattiat ja tyhjennä roska-astiat.'
    },
    school: {
        address: 'Esimerkkikuja 4, 33800 Tampere',
        service: 'Ylläpitosiivous',
        areaSquareMeters: 360,
        hourlyLaborCostCents: 2600,
        materialsCostCents: 1200,
        billingAmountCents: 15000,
        instructions: 'Siivoa luokkatilat, käytävät ja yhteiset saniteettitilat.'
    },
    shop: {
        address: 'Demokatu 8, 33200 Tampere',
        service: 'Liiketilasiivous',
        areaSquareMeters: 180,
        hourlyLaborCostCents: 2500,
        materialsCostCents: 1000,
        billingAmountCents: 10000,
        instructions: 'Puhdista sisäänkäynnit, myymälän lattiat ja yhteiset kosketuspinnat.'
    },
    clinic: {
        address: 'Mallipolku 3, 33500 Tampere',
        service: 'Klinikkasiivous',
        areaSquareMeters: 120,
        hourlyLaborCostCents: 3000,
        materialsCostCents: 1500,
        billingAmountCents: 11000,
        instructions: 'Siivoa odotustila ja vastaanottotilat kohteen työohjeen mukaisesti.'
    },
    lobby: {
        address: 'Esimerkkiranta 6, 33200 Tampere',
        service: 'Aulasiivous',
        areaSquareMeters: 150,
        hourlyLaborCostCents: 2400,
        materialsCostCents: 600,
        billingAmountCents: 8500,
        instructions: 'Pese aulan lattia, pyyhi lasipinnat ja siisti sisäänkäynti.'
    }
}

export function getShiftDetails(shiftId: string): ShiftDetails | undefined {
    if (!Object.hasOwn(detailsByShiftId, shiftId)) return undefined
    const details = detailsByShiftId[shiftId]
    return details ? { ...details } : undefined
}
