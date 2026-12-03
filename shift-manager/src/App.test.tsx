import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import App from './App'

test('Finnish shift and employee views are reachable through horizontal navigation', async () => {
    const user = userEvent.setup()
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Työvuorot' })).toBeVisible()
    expect(screen.getByLabelText('Avoimet vuorot')).toHaveTextContent('1')
    expect(screen.getAllByRole('button', { name: /^Etsi sijainen:/ })).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Etsi sijainen: Sataman aula' })).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Työntekijät' }))
    expect(screen.getByRole('heading', { name: 'Työntekijät' })).toBeVisible()
    expect(screen.getByText('Anna Aalto')).toBeVisible()
})
test('replacement panel opens contextually and closes with focus restored', async () => {
    const user = userEvent.setup()
    render(<App />)
    expect(screen.queryByRole('region', { name: 'Sijaisen valinta' })).not.toBeInTheDocument()
    const trigger = screen.getByRole('button', { name: 'Etsi sijainen: Sataman aula' })
    await user.click(trigger)
    expect(screen.getByRole('region', { name: 'Sijaisen valinta' })).toHaveTextContent(
        'Sataman aula'
    )
    await user.click(screen.getByRole('button', { name: 'Sulje sijaisen valinta' }))
    expect(screen.queryByRole('region', { name: 'Sijaisen valinta' })).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
})
