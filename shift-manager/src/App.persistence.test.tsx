import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, test, vi } from 'vitest'
import App from './App'
import { createDemoData } from './data/demoData'
import { STORAGE_KEY } from './persistence/storage'

afterEach(() => vi.restoreAllMocks())
test('assignment survives unmount and a fresh application mount', async () => {
    const user = userEvent.setup()
    const view = render(<App />)
    await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Sataman aula' }))
    await user.click(screen.getByRole('radio', { name: /Sara Niemi/ }))
    await user.click(screen.getByRole('button', { name: 'Vahvista sijainen' }))
    view.unmount()
    render(<App />)
    expect(
        within(screen.getByRole('article', { name: 'Sataman aula' })).getByText('Sara Niemi')
    ).toBeVisible()
})
test('reset restores seeded employees, assignments and saved state', async () => {
    const confirmation = vi.spyOn(window, 'confirm').mockReturnValue(true)
    const user = userEvent.setup()
    const changed = createDemoData()
    changed.shifts[4].employeeId = 'sara'
    changed.employees[0].available = false
    localStorage.setItem(STORAGE_KEY, JSON.stringify(changed))
    render(<App initialState={changed} />)
    await user.click(screen.getByRole('button', { name: 'Palauta demo' }))
    expect(
        within(screen.getByRole('article', { name: 'Sataman aula' })).getByText('Ilman työntekijää')
    ).toBeVisible()
    expect(confirmation).toHaveBeenCalledWith(
        'Palautetaanko alkuperäinen demo? Demoon tehdyt muutokset poistuvat.'
    )
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual(createDemoData())
    expect(screen.getByRole('status')).toHaveTextContent('Demo palautettu alkuperäiseen tilaan.')
    await user.click(screen.getByRole('button', { name: 'Työntekijät' }))
    expect(
        within(screen.getByRole('article', { name: 'Anna Aalto' })).getByText('Käytettävissä')
    ).toBeVisible()
})

test('absence survives reopening and restores employee status, released shifts and counters', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const user = userEvent.setup()
    const view = render(<App />)
    await user.click(screen.getByRole('button', { name: 'Työntekijät' }))
    await user.click(screen.getByRole('button', { name: 'Merkitse Anna Aalto poissaolevaksi' }))
    view.unmount()
    render(<App />)
    expect(screen.getByLabelText('Avoimet vuorot')).toHaveTextContent('3')
    expect(
        within(screen.getByRole('article', { name: 'Ratapihankadun toimisto' })).getByText(
            'Ilman työntekijää'
        )
    ).toBeVisible()
    expect(
        within(screen.getByRole('article', { name: 'Klinikka Valo' })).getByText('Anna Aalto')
    ).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Työntekijät' }))
    expect(
        within(screen.getByRole('article', { name: 'Anna Aalto' })).getByText('Poissa')
    ).toBeVisible()
})
test('cancelling reset preserves saved changes and the open replacement selection', async () => {
    const confirmation = vi.spyOn(window, 'confirm').mockReturnValue(false)
    const user = userEvent.setup()
    const changed = createDemoData()
    changed.employees[0].available = false
    localStorage.setItem(STORAGE_KEY, JSON.stringify(changed))
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Sataman aula' }))
    await user.click(screen.getByRole('radio', { name: /Sara Niemi/ }))
    await user.click(screen.getByRole('button', { name: 'Palauta demo' }))
    expect(confirmation).toHaveBeenCalledOnce()
    expect(screen.getByRole('region', { name: 'Sijaisen valinta' })).toBeVisible()
    expect(screen.getByRole('radio', { name: /Sara Niemi/ })).toBeChecked()
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual(changed)
})
test('blocked saving keeps an assignment usable and warns that changes are only in memory', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new DOMException('Full', 'QuotaExceededError')
    })
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Sataman aula' }))
    await user.click(screen.getByRole('radio', { name: /Sara Niemi/ }))
    await user.click(screen.getByRole('button', { name: 'Vahvista sijainen' }))
    expect(
        within(screen.getByRole('article', { name: 'Sataman aula' })).getByText('Sara Niemi')
    ).toBeVisible()
    expect(screen.getByRole('alert')).toHaveTextContent('Muutoksia ei voitu tallentaa')
    expect(screen.getByLabelText('Avoimet vuorot')).toHaveTextContent('0')
})
test('reset still works in memory when saving fails and a later successful reset clears the warning', async () => {
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    const saving = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
        throw new DOMException('Blocked', 'SecurityError')
    })
    const user = userEvent.setup()
    const changed = createDemoData()
    changed.shifts[4].employeeId = 'sara'
    render(<App initialState={changed} />)
    await user.click(screen.getByRole('button', { name: 'Palauta demo' }))
    expect(screen.getByLabelText('Avoimet vuorot')).toHaveTextContent('1')
    expect(screen.getByRole('alert')).toHaveTextContent('Muutoksia ei voitu tallentaa')
    saving.mockRestore()
    await user.click(screen.getByRole('button', { name: 'Palauta demo' }))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual(createDemoData())
})
