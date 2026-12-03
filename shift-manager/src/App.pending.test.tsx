import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import App from './App'
import { createDemoData } from './data/demoData'
import { STORAGE_KEY } from './persistence/storage'

// Expected RED until tomorrow: full user outcomes, not placeholder text checks.
test('absence releases pending shifts while completed shift keeps its employee', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: 'Työntekijät' }))
  await user.click(screen.getByRole('button', { name: 'Merkitse Anna Aalto poissaolevaksi' }))
  expect(screen.getByRole('status')).toHaveTextContent('Anna Aalto merkitty poissaolevaksi')
  await user.click(screen.getByRole('button', { name: 'Työvuorot' }))
  expect(within(screen.getByRole('article', { name: 'Ratapihankadun toimisto' })).getByText('Ilman työntekijää')).toBeVisible()
  expect(within(screen.getByRole('article', { name: 'Koivulan koulu' })).getByText('Ilman työntekijää')).toBeVisible()
  expect(within(screen.getByRole('article', { name: 'Klinikka Valo' })).getByText('Anna Aalto')).toBeVisible()
})
test('replacement confirmation updates the shift and dashboard count', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Sataman aula' }))
  await user.click(screen.getByRole('radio', { name: /Sara Niemi/ }))
  await user.click(screen.getByRole('button', { name: 'Vahvista sijainen' }))
  expect(within(screen.getByRole('article', { name: 'Sataman aula' })).getByText('Sara Niemi')).toBeVisible()
  expect(screen.getByLabelText('Avoimet vuorot')).toHaveTextContent('0')
  expect(screen.queryByRole('region', { name: 'Sijaisen valinta' })).not.toBeInTheDocument()
})
test('no eligible employee produces an actionable warning with no confirmation', async () => {
  const user = userEvent.setup()
  const state = createDemoData()
  state.employees.forEach(e => { e.available = false })
  render(<App initialState={state} />)
  await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Sataman aula' }))
  expect(screen.getByRole('alert')).toHaveTextContent('Sopivaa sijaista ei löytynyt')
  expect(screen.getByRole('button', { name: 'Vahvista sijainen' })).toBeDisabled()
})
test('assignment survives unmount and a fresh application mount', async () => {
  const user = userEvent.setup()
  const view = render(<App />)
  await user.click(screen.getByRole('button', { name: 'Etsi sijainen: Sataman aula' }))
  await user.click(screen.getByRole('radio', { name: /Sara Niemi/ }))
  await user.click(screen.getByRole('button', { name: 'Vahvista sijainen' }))
  view.unmount()
  render(<App />)
  expect(within(screen.getByRole('article', { name: 'Sataman aula' })).getByText('Sara Niemi')).toBeVisible()
})
test('reset restores seeded employees, assignments and saved state', async () => {
  const user = userEvent.setup()
  const changed = createDemoData()
  changed.shifts[4].employeeId = 'sara'
  changed.employees[0].available = false
  localStorage.setItem(STORAGE_KEY, JSON.stringify(changed))
  render(<App initialState={changed} />)
  await user.click(screen.getByRole('button', { name: 'Palauta demo' }))
  expect(within(screen.getByRole('article', { name: 'Sataman aula' })).getByText('Ilman työntekijää')).toBeVisible()
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual(createDemoData())
})
