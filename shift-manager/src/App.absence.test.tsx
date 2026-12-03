import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import App from './App'

test('absence releases pending shifts while completed shift keeps its employee', async () => {
  const user = userEvent.setup()
  render(<App />)
  await user.click(screen.getByRole('button', { name: 'Työntekijät' }))
  await user.click(screen.getByRole('button', { name: 'Merkitse Anna Aalto poissaolevaksi' }))
  expect(screen.getByRole('status')).toHaveTextContent('Anna Aalto merkitty poissaolevaksi')
  expect(within(screen.getByRole('article', { name: 'Anna Aalto' })).getByText('Poissa')).toBeVisible()
  expect(screen.queryByRole('button', { name: 'Merkitse Anna Aalto poissaolevaksi' })).not.toBeInTheDocument()
  expect(screen.getByLabelText('Avoimet vuorot')).toHaveTextContent('3')
  expect(screen.getByLabelText('Valmiit vuorot')).toHaveTextContent('1')
  await user.click(screen.getByRole('button', { name: 'Työvuorot' }))
  expect(within(screen.getByRole('article', { name: 'Ratapihankadun toimisto' })).getByText('Ilman työntekijää')).toBeVisible()
  expect(within(screen.getByRole('article', { name: 'Koivulan koulu' })).getByText('Ilman työntekijää')).toBeVisible()
  expect(within(screen.getByRole('article', { name: 'Klinikka Valo' })).getByText('Anna Aalto')).toBeVisible()
  expect(within(screen.getByRole('article', { name: 'Kauppakeskus Aava' })).getByText('Mika Laine')).toBeVisible()
  await user.click(screen.getByRole('button', { name: 'Työntekijät' }))
  expect(within(screen.getByRole('article', { name: 'Anna Aalto' })).getByText('Poissa')).toBeVisible()
})
