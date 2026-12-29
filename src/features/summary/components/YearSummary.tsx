import type { FC } from 'react'

interface YearSummaryProps {
    activeYear: number
}

export const YearSummary: FC<YearSummaryProps> = ({ activeYear }) => {
    return (
        <div>Year: {activeYear}</div>
    )
}
