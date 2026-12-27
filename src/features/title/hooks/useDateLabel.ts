import { useState } from 'react'
import { format, isBefore, isAfter, isSameMonth, DATE_FORMATS } from 'lib/date'
import { useDateFromParams } from 'features/date'

import type { UseDateLabelReturn, ChangeDirection } from '../types'

export const useDateLabel = (): UseDateLabelReturn => {
  const [activeDate] = useDateFromParams()
  const [{ displayedDate, lastDate }, setDates] = useState({
    displayedDate: activeDate,
    lastDate: activeDate
  })

  if (!isSameMonth(activeDate, displayedDate)) {
    setDates({ displayedDate: activeDate, lastDate: displayedDate })
  }

  const thisMonth = format(activeDate, DATE_FORMATS.calendarTitleMonth)
  const lastMonth = format(lastDate, DATE_FORMATS.calendarTitleMonth)

  let direction: ChangeDirection = 'none'
  if (isBefore(activeDate, lastDate)) {
    direction = 'back'
  }
  if (isAfter(activeDate, lastDate)) {
    direction = 'forward'
  }

  return {
    thisMonth,
    lastMonth,
    datetime: format(activeDate, DATE_FORMATS.dateTimeAttrMonth),
    yearLabel: format(activeDate, DATE_FORMATS.calendarTitleYear),
    direction
  }
}
