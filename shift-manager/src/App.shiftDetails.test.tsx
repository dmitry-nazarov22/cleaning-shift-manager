import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import App from './App'
import { createDemoData } from './data/demoData'

afterEach(() => vi.restoreAllMocks())

test('clicking a shift opens its current schedule, fictional site details and cost breakdown', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('article', { name: 'Ratapihankadun toimisto' }))
    const card = screen.getByRole('region', { name: 'Työvuoron tiedot' })
    expect(within(card).getByRole('heading', { name: 'Ratapihankadun toimisto' })).toBeVisible()
    for (const text of [
        'Anna Aalto',
        '4.12.2026',
        '10:00–13:00',
        '3 h',
        'Mallikatu 12, 33100 Tampere',
        'Toimistosiivous',
        '240 m²'
    ]) {
        expect(within(card).getByText(text)).toBeVisible()
    }
    expect(within(card).getByText(/72,00\s*€/)).toBeVisible()
    expect(within(card).getByText(/8,00\s*€/)).toBeVisible()
    expect(within(card).getByText(/80,00\s*€/)).toBeVisible()
    expect(within(card).getByText(/120,00\s*€/)).toBeVisible()
    expect(within(card).getByText(/Kuvitteelliset arviot/)).toBeVisible()
    expect(within(card).queryByRole('button', { name: /Etsi sijainen/ })).not.toBeInTheDocument()
    await user.click(screen.getByRole('article', { name: 'Koivulan koulu' }))
    expect(screen.getAllByRole('region', { name: 'Työvuoron tiedot' })).toHaveLength(1)
    expect(
        within(screen.getByRole('region', { name: 'Työvuoron tiedot' })).getByRole('heading', {
            name: 'Koivulan koulu'
        })
    ).toBeVisible()
})

test('details open from the keyboard and Escape restores focus to the shift button', async () => {
    const user = userEvent.setup()
    render(<App />)
    const trigger = screen.getByRole('button', {
        name: 'Näytä vuoron tiedot: Ratapihankadun toimisto'
    })
    trigger.focus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('region', { name: 'Työvuoron tiedot' })).toBeVisible()
    expect(screen.getByRole('button', { name: 'Sulje vuoron tiedot' })).toHaveFocus()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('region', { name: 'Työvuoron tiedot' })).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
})

test('an open shift can move from details to replacement selection without opening both panels', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('article', { name: 'Sataman aula' }))
    const card = screen.getByRole('region', { name: 'Työvuoron tiedot' })
    expect(within(card).getByText('Ilman työntekijää')).toBeVisible()
    await user.click(within(card).getByRole('button', { name: /Etsi sijainen/ }))
    expect(screen.queryByRole('region', { name: 'Työvuoron tiedot' })).not.toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Sijaisen valinta' })).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Sulje sijaisen valinta' }))
    await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Sataman aula' }))
    expect(screen.queryByRole('region', { name: 'Työvuoron tiedot' })).not.toBeInTheDocument()
})

test('details reflect absence, reassignment and saved ownership after reopening', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const user = userEvent.setup()
    const view = render(<App />)
    await user.click(screen.getByRole('button', { name: 'Työntekijät' }))
    await user.click(screen.getByRole('button', { name: 'Merkitse Anna Aalto poissaolevaksi' }))
    await user.click(screen.getByRole('button', { name: 'Työvuorot' }))
    await user.click(screen.getByRole('article', { name: 'Ratapihankadun toimisto' }))
    const card = screen.getByRole('region', { name: 'Työvuoron tiedot' })
    expect(within(card).getByText('Ilman työntekijää')).toBeVisible()
    await user.click(within(card).getByRole('button', { name: /Etsi sijainen/ }))
    await user.click(screen.getByRole('radio', { name: /Sara Niemi/ }))
    await user.click(screen.getByRole('button', { name: 'Vahvista sijainen' }))
    await user.click(screen.getByRole('article', { name: 'Ratapihankadun toimisto' }))
    expect(
        within(screen.getByRole('region', { name: 'Työvuoron tiedot' })).getByText('Sara Niemi')
    ).toBeVisible()
    view.unmount()
    render(<App />)
    await user.click(screen.getByRole('article', { name: 'Ratapihankadun toimisto' }))
    const savedCard = screen.getByRole('region', { name: 'Työvuoron tiedot' })
    expect(within(savedCard).getByText('Sara Niemi')).toBeVisible()
    expect(within(savedCard).getByText('Mallikatu 12, 33100 Tampere')).toBeVisible()
})

test('completed shift details preserve the assigned employee and do not offer replacement', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('article', { name: 'Klinikka Valo' }))
    const card = screen.getByRole('region', { name: 'Työvuoron tiedot' })
    expect(within(card).getByText('Anna Aalto')).toBeVisible()
    expect(within(card).getByText('Valmis')).toBeVisible()
    expect(within(card).queryByRole('button', { name: /Etsi sijainen/ })).not.toBeInTheDocument()
})

test('saved shifts without site metadata still show their schedule and a clear fallback', async () => {
    const state = createDemoData()
    state.shifts[0].id = 'custom-office'
    const user = userEvent.setup()
    render(<App initialState={state} />)
    await user.click(screen.getByRole('article', { name: 'Ratapihankadun toimisto' }))
    const card = screen.getByRole('region', { name: 'Työvuoron tiedot' })
    expect(within(card).getByText('Anna Aalto')).toBeVisible()
    expect(within(card).getByText('10:00–13:00')).toBeVisible()
    expect(within(card).getByText('Kohteen lisätietoja ei ole saatavilla.')).toBeVisible()
})
