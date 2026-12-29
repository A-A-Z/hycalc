import { YearSummary } from 'features/summary'
import { MainWrapper } from './MainWrapper'

import type { FC } from 'react'

export const SummaryView: FC = () => {
  const year = 1999
  return (
    <MainWrapper>
      <YearSummary activeYear={year} />
    </MainWrapper>
  )
}
