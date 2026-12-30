import { eachMonthOfInterval, endOfYear } from 'lib/date'
import { MonthRow } from './MonthRow'
import '../assets/year-summary-table.css'

import type { FC } from 'react'

interface YearSummaryProps {
  activeYear: number
}

export const YearSummary: FC<YearSummaryProps> = ({ activeYear }) => {
  const start = new Date(activeYear, 0, 1)
  const months = eachMonthOfInterval({ start, end: endOfYear(start) })

  return (
    <div>
      <table className="year-summary-table">
        <caption className="visually-hidden">Year summary for {activeYear}</caption>
        <thead className="visually-hidden">
          <tr>
            <th scope="col">Month name</th>
            <th scope="col">Entires count</th>
            <th scope="col">Ratio percent</th>
            <th scope="col">Ratio count</th>
          </tr>
        </thead>
        <tbody>
          {months.map(month => (
            <MonthRow key={month.getTime()} month={month} />
          ))}
        </tbody>
      </table>
    </div>
  )
}
