import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import App from './App'
import * as scheduling from './domain/scheduling'

afterEach(() => vi.restoreAllMocks())

test('replacement confirmation updates the shift and dashboard count', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Sataman aula' }))
    expect(screen.getByRole('button', { name: 'Vahvista sijainen' })).toBeDisabled()
    await user.click(screen.getByRole('radio', { name: /Sara Niemi/ }))
    expect(screen.getByRole('button', { name: 'Vahvista sijainen' })).toBeEnabled()
    await user.click(screen.getByRole('button', { name: 'Vahvista sijainen' }))
    expect(
        within(screen.getByRole('article', { name: 'Sataman aula' })).getByText('Sara Niemi')
    ).toBeVisible()
    expect(screen.getByLabelText('Avoimet vuorot')).toHaveTextContent('0')
    expect(screen.queryByRole('region', { name: 'Sijaisen valinta' })).not.toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent(
        'Sara Niemi vahvistettu sijaiseksi: Sataman aula'
    )
    expect(
        screen.queryByRole('button', { name: 'Etsi sijainen: Sataman aula' })
    ).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Työvuorot' })).toHaveFocus()
})

test('a rejected assignment keeps the panel open and shows a Finnish error without changing the shift', async () => {
    vi.spyOn(scheduling, 'assignReplacement').mockImplementation(() => {
        throw new Error('Employee unavailable')
    })
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Sataman aula' }))
    await user.click(screen.getByRole('radio', { name: /Sara Niemi/ }))
    await user.click(screen.getByRole('button', { name: 'Vahvista sijainen' }))
    expect(screen.getByRole('alert')).toHaveTextContent(
        'Työntekijä on poissa. Valitse toinen sijainen.'
    )
    expect(screen.getByRole('region', { name: 'Sijaisen valinta' })).toBeVisible()
    expect(
        within(screen.getByRole('article', { name: 'Sataman aula' })).getByText('Ilman työntekijää')
    ).toBeVisible()
    expect(screen.getByLabelText('Avoimet vuorot')).toHaveTextContent('1')
})
test('absence followed by assignment changes the next candidate list and workload ranking', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Työntekijät' }))
    await user.click(screen.getByRole('button', { name: 'Merkitse Anna Aalto poissaolevaksi' }))
    await user.click(screen.getByRole('button', { name: 'Työvuorot' }))
    await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Ratapihankadun toimisto' }))
    await user.click(screen.getByRole('radio', { name: /Sara Niemi/ }))
    await user.click(screen.getByRole('button', { name: 'Vahvista sijainen' }))
    expect(screen.getByLabelText('Avoimet vuorot')).toHaveTextContent('2')
    await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Koivulan koulu' }))
    const panel = screen.getByRole('region', { name: 'Sijaisen valinta' })
    expect(
        within(panel)
            .getAllByRole('radio')
            .map((input) => input.getAttribute('value'))
    ).toEqual(['mika', 'sara'])
    expect(within(panel).getByRole('radio', { name: /Sara Niemi.*3 h/ })).toBeVisible()
})
