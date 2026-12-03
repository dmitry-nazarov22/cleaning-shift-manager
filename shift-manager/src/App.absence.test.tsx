import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import App from './App'

afterEach(() => vi.restoreAllMocks())

test('absence releases pending shifts while completed shift keeps its employee', async () => {
    const confirmation = vi.spyOn(window, 'confirm').mockReturnValue(true)
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Työntekijät' }))
    await user.click(screen.getByRole('button', { name: 'Merkitse Anna Aalto poissaolevaksi' }))
    expect(confirmation).toHaveBeenCalledOnce()
    expect(confirmation).toHaveBeenCalledWith(
        'Merkitäänkö Anna Aalto poissaolevaksi?\n\nVapautettavia odottavia työvuoroja: 2. Valmistuneet vuorot säilyvät ennallaan.'
    )
    expect(screen.getByRole('status')).toHaveTextContent('Anna Aalto merkitty poissaolevaksi')
    expect(
        within(screen.getByRole('article', { name: 'Anna Aalto' })).getByText('Poissa')
    ).toBeVisible()
    expect(
        screen.queryByRole('button', { name: 'Merkitse Anna Aalto poissaolevaksi' })
    ).not.toBeInTheDocument()
    expect(screen.getByLabelText('Avoimet vuorot')).toHaveTextContent('3')
    expect(screen.getByLabelText('Valmiit vuorot')).toHaveTextContent('1')
    await user.click(screen.getByRole('button', { name: 'Työvuorot' }))
    expect(
        within(screen.getByRole('article', { name: 'Ratapihankadun toimisto' })).getByText(
            'Ilman työntekijää'
        )
    ).toBeVisible()
    expect(
        within(screen.getByRole('article', { name: 'Koivulan koulu' })).getByText(
            'Ilman työntekijää'
        )
    ).toBeVisible()
    expect(screen.getAllByRole('button', { name: /^Etsi sijainen:/ })).toHaveLength(3)
    expect(
        screen.getByRole('button', { name: 'Etsi sijainen: Ratapihankadun toimisto' })
    ).toBeVisible()
    expect(screen.getByRole('button', { name: 'Etsi sijainen: Koivulan koulu' })).toBeVisible()
    expect(
        within(screen.getByRole('article', { name: 'Klinikka Valo' })).getByText('Anna Aalto')
    ).toBeVisible()
    expect(
        within(screen.getByRole('article', { name: 'Kauppakeskus Aava' })).getByText('Mika Laine')
    ).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Työntekijät' }))
    expect(
        within(screen.getByRole('article', { name: 'Anna Aalto' })).getByText('Poissa')
    ).toBeVisible()
})

test('cancelling the absence confirmation preserves employee, assignments and counters', async () => {
    const confirmation = vi.spyOn(window, 'confirm').mockReturnValue(false)
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Työntekijät' }))
    await user.click(screen.getByRole('button', { name: 'Merkitse Anna Aalto poissaolevaksi' }))
    expect(confirmation).toHaveBeenCalledOnce()
    expect(
        within(screen.getByRole('article', { name: 'Anna Aalto' })).getByText('Käytettävissä')
    ).toBeVisible()
    expect(screen.getByRole('button', { name: 'Merkitse Anna Aalto poissaolevaksi' })).toBeEnabled()
    expect(screen.getByLabelText('Avoimet vuorot')).toHaveTextContent('1')
    expect(screen.getByRole('status')).not.toHaveTextContent('Anna Aalto merkitty poissaolevaksi')
    await user.click(screen.getByRole('button', { name: 'Työvuorot' }))
    for (const site of ['Ratapihankadun toimisto', 'Koivulan koulu', 'Klinikka Valo']) {
        expect(
            within(screen.getByRole('article', { name: site })).getByText('Anna Aalto')
        ).toBeVisible()
    }
})
