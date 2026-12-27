import { StrictMode } from 'react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { describe, afterEach, expect, test, vi } from 'vitest'
import { CalendarView } from './CalendarPage'

afterEach(() => {
  vi.useRealTimers()
  localStorage.clear()
})

describe('<CalendarPage />', () => {
  test('month navigation keeps the label, saved records and keyboard focus in sync', () => {
    vi.useFakeTimers({ now: new Date(2031, 5, 15) })
    localStorage.setItem('2026-12', '{"1":"onsite"}')
    localStorage.setItem('2027-1', '{"1":"remote","2":"remote"}')

    render(
      <StrictMode>
        <MemoryRouter initialEntries={['/2026/dec']}>
          <Routes>
            <Route path="/:year/:month" element={<CalendarView />} />
          </Routes>
        </MemoryRouter>
      </StrictMode>
    )
    expect(screen.getByRole('status')).toHaveTextContent('December 2026, 100 percent')

    fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
    expect(screen.getByRole('status')).toHaveTextContent('January 2027, 0 percent')
    const heading = screen.getByRole('heading', { level: 2 })
    expect(within(heading).getByText('December')).toHaveAttribute('aria-hidden', 'true')

    const days = within(screen.getByRole('grid')).getAllByRole('button')
    days[0].focus()
    fireEvent.keyDown(days[0], { key: 'ArrowDown' })
    expect(days[7]).toHaveFocus()

    fireEvent.click(days[0])
    expect(screen.getByRole('status')).toHaveTextContent('January 2027, 50 percent')
    fireEvent.keyDown(screen.getByRole('group', { name: /select month/i }), { key: 'ArrowUp' })
    expect(screen.getByRole('status')).toHaveTextContent('December 2026, 100 percent')

    // Return before the debounced save would normally run.
    fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
    expect(screen.getByRole('status')).toHaveTextContent('January 2027, 50 percent')
    act(() => { vi.advanceTimersByTime(1500) })
    expect(localStorage.getItem('2027-1')).toBe('{"1":"onsite","2":"remote"}')
    expect(localStorage.getItem('2026-12')).toBe('{"1":"onsite"}')
  })
})

