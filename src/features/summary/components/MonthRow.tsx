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
        <time dateTime={format(month, DATE_FORMATS.dateTimeAttrMonth)}>
          {format(month, DATE_FORMATS.calendarTitleMonth)}
        </time>
      </th>
      <td>Cell 2</td>
      <td>Cell 3</td>
    </tr>
  )
}
