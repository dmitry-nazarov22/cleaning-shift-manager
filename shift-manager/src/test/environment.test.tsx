import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'

test('renders accessible React content', () => {
    render(<button>Valmis</button>)
    expect(screen.getByRole('button', { name: 'Valmis' })).toBeEnabled()
})
