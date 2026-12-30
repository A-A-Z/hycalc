import { useDateFromParams } from 'features/date'
import { YearSummary } from 'features/summary'
import { MainWrapper } from './MainWrapper'

import type { FC } from 'react'

export const SummaryView: FC = () => {
  const [, year] = useDateFromParams()

  return (
    <MainWrapper>
      <YearSummary activeYear={year} />
    </MainWrapper>
  )
}
