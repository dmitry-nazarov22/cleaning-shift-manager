import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import App from './App'
import { createDemoData } from './data/demoData'

afterEach(() => vi.restoreAllMocks())

test('no eligible employee produces an actionable warning with no confirmation', async () => {
    const user = userEvent.setup()
    const state = createDemoData()
    state.employees.forEach((e) => {
        e.available = false
    })
    render(<App initialState={state} />)
    await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Sataman aula' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Sopivaa sijaista ei löytynyt')
    expect(screen.getByRole('button', { name: 'Vahvista sijainen' })).toBeDisabled()
})

test('panel lists eligible candidates in workload order and requires explicit confirmation', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Sataman aula' }))
    const panel = screen.getByRole('region', { name: 'Sijaisen valinta' })
    const candidates = within(panel).getAllByRole('radio')
    expect(candidates.map((input) => input.getAttribute('value'))).toEqual(['sara', 'mika', 'anna'])
    expect(within(panel).queryByText('Olli Koski')).not.toBeInTheDocument()
    expect(within(panel).getByRole('radio', { name: /Sara Niemi.*0 h/ })).toBeVisible()
    expect(within(panel).getByRole('radio', { name: /Mika Laine.*2 h/ })).toBeVisible()
    expect(within(panel).getByRole('radio', { name: /Anna Aalto.*8 h/ })).toBeVisible()
    await user.click(candidates[0])
    expect(candidates[0]).toBeChecked()
    expect(screen.getByRole('button', { name: 'Vahvista sijainen' })).toBeEnabled()
    expect(
        within(screen.getByRole('article', { name: 'Sataman aula' })).getByText('Ilman työntekijää')
    ).toBeVisible()
    expect(screen.getByLabelText('Avoimet vuorot')).toHaveTextContent('1')
})
test('absence is reflected in candidates and switching the target clears the selection', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Työntekijät' }))
    await user.click(screen.getByRole('button', { name: 'Merkitse Anna Aalto poissaolevaksi' }))
    await user.click(screen.getByRole('button', { name: 'Työvuorot' }))
    await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Ratapihankadun toimisto' }))
    let panel = screen.getByRole('region', { name: 'Sijaisen valinta' })
    expect(
        within(panel)
            .getAllByRole('radio')
            .map((input) => input.getAttribute('value'))
    ).toEqual(['sara', 'mika'])
    await user.click(within(panel).getByRole('radio', { name: /Sara Niemi/ }))
    await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Koivulan koulu' }))
    panel = screen.getByRole('region', { name: 'Sijaisen valinta' })
    expect(within(panel).getByRole('heading', { name: 'Koivulan koulu' })).toBeVisible()
    expect(
        within(panel)
            .getAllByRole('radio')
            .every((input) => !(input as HTMLInputElement).checked)
    ).toBe(true)
})
