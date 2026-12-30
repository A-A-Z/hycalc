import { MemoryRouter, Route, Routes } from 'react-router'
import { render, screen, within } from '@testing-library/react'
import { expect, test } from 'vitest'
import { SummaryView } from './Summary'

test('the summary lists every month of the requested year in order', () => {
  render(
    <MemoryRouter initialEntries={['/summary/2024']}>
      <Routes>
        <Route path="/summary/:year" element={<SummaryView />} />
      </Routes>
    </MemoryRouter>
  )

  expect(screen.getByText('Year: 2024')).toBeInTheDocument()
  const headers = within(screen.getByRole('table')).getAllByRole('rowheader')
  const months = headers.map(header => within(header).getByRole('time'))
  expect(months.map(month => month.textContent)).toEqual([
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ])
  months.forEach((month, index) => {
    expect(month).toHaveAttribute('datetime', `2024-${String(index + 1).padStart(2, '0')}`)
  })
})
