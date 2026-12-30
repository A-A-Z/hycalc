import { Link } from 'react-router'
import { DATE_FORMATS, format } from 'lib/date'
import '../assets/month-row.css'

import type { FC } from 'react'

interface MonthRowProps {
  month: Date
}

export const MonthRow : FC<MonthRowProps> = ({ month }) => {
  return (
    <tr className="month-row">
      <th scope="row">
        <Link
          to={format(month, '/yyyy/MMM').toLowerCase()}
          aria-label={format(month, DATE_FORMATS.monthLabelSR)}
        >
          <time dateTime={format(month, DATE_FORMATS.dateTimeAttrMonth)}>
            {format(month, DATE_FORMATS.calendarTitleMonth)}
          </time>
        </Link>
      </th>
      <td>14</td>
      <td>50%</td>
      <td>data</td>
    </tr>
  )
}
