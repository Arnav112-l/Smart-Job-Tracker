import { useMemo } from 'react'

export function usePipelineCounts(jobs) {
  return useMemo(() => {
    return jobs.reduce((acc, job) => {
      acc[job.status] = (acc[job.status] || 0) + 1
      return acc
    }, {
      Applied: 0,
      Interviewing: 0,
      Offer: 0,
      Rejected: 0
    })
  }, [jobs])
}
